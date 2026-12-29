---
id: embody-sdk
title: "TestMu Embody SDK (TypeScript)"
sidebar_label: "SDK"
description: "@testmuai/embody-sdk lets your code lease a machine on TestMu Embody and drive it: a real iPhone or Android phone, an Android emulator, the iOS Simulator on a macOS VM, a macOS desktop or a Linux."
keywords:
  - testmu embody
  - testmu embody sdk
  - ai agent sandbox
  - embody mcp server
url: https://www.testmuai.com/support/docs/embody-sdk/
site_name: TestMu AI
slug: embody-sdk/
canonical: https://www.testmuai.com/support/docs/embody-sdk/
---

# TestMu Embody SDK (TypeScript)

`@testmuai/embody-sdk` lets your code lease a machine on [TestMu Embody](https://www.testmuai.com/embody/) and drive it: a real iPhone or Android phone, an Android emulator, the iOS Simulator on a macOS VM, a macOS desktop or a Linux desktop. Take screenshots, tap and type, read the UI tree, run commands, move files, install apps, record the screen and read device logs, then release the machine; it is wiped for the next user.

It is the same client the Embody MCP server and CLI run on. It also ships a fake Embody backend (`@testmuai/embody-sdk/fake`) so your own tests run offline.

## Install

---

```bash
npm install @testmuai/embody-sdk
```

Node 22.18 or later. No runtime dependencies (it uses `fetch`).

## Sign in

---

The client reads `EMBODY_TOKEN`, or `LT_USERNAME` and `LT_ACCESS_KEY` (your TestMu AI username and access key, from your account settings), and talks to `https://embody-api.lambdatest.com` unless `EMBODY_API_URL` says otherwise. Leases spend TestMu AI credits per minute; plans and prices are at [https://www.testmuai.com/pricing/?product=embody](https://www.testmuai.com/pricing/?product=embody).

```javascript
import { Client } from '@testmuai/embody-sdk';

// Talks to the Embody API in production (https://embody-api.lambdatest.com) unless baseUrl or EMBODY_API_URL says
// otherwise. Credentials: username and accessKey, or LT_USERNAME / LT_ACCESS_KEY, or a token (EMBODY_TOKEN).
const client = new Client(); // or new Client({ username: 'alice', accessKey: process.env.LT_ACCESS_KEY })

const lease = await client.leases.create({ template: 'android-emulator' }); // waits until ready
try {
  const shot = await lease.look({ maxEdge: 1024 });   // screenshot + UI tree where the machine has one
  await lease.input.tap(100, 200);
  await lease.input.type('hello');
  const result = await lease.process.exec('getprop ro.build.version.release');
  console.log(shot.width, shot.height, result);
} finally {
  await lease.release();
}
```

An iOS Simulator comes ready to drive: `client.leases.create({ template: 'ios-simulator', osVersion: '26.2', device: 'iPhone 17 Pro' })` (both optional) leases the macOS template whose image has that iOS version, and the lease is ready once the Simulator is booted; `lease.view.simulator` has its `udid`. Drive it with `lease.look({ target: 'simulator' })` and the `simulator` calls.

`client.releaseOnExit()` releases tracked leases when the process exits; the lease TTL on the server is the real orphan guard. Toolbox calls carry only the lease's own token (`ltl_…`), never your username and access key; a lease from `client.leases.list()` fetches its token on first use. Errors are `AgentInfraError` with a `code`, a `nextStep` and `details` (lease ID, idempotency key, …).

macOS desktops have an accessibility tree: `lease.look()` carries it and `lease.ui.snapshot()`/`act()`/`wait()` target elements by ref or text, as on the emulator. When the machine cannot read the tree, `look()` still returns the screenshot, with `treeError` saying why. There `lease.windows()` lists the windows, `lease.input.swipe()` is a drag, `lease.look({ region: { x, y, width, height } })` zooms into part of the screen (screen points, full resolution; screen x = `origin.x` + pixel x × `scale`), and `lease.fs` adds `stat`, `remove` (`recursive`), `move`, `mkdir` and `read(path, { offset, length })` for large files. Linux desktops have none of these.

`client.leases.metrics(id, { from })` answers the lease's machine metrics per minute (max CPU, max memory, bytes in and out, peak rates), a day a page; pass `next` as `from`. A lease's `network` is its plan: `quota_bytes` is the internet bytes that one lease may receive and send together, and its internet traffic stops when it reaches them.

A real device or emulator lease created with `deviceLogs: true` captures logcat or the iOS syslog. `client.leases.deviceLogs(id, { offset })` (or `lease.deviceLogs`) reads it live as `{ text, data, nextOffset, size }` (`data` the raw bytes); pass `nextOffset` as `offset` to read on (a call answers at most 8 MB; read on while `nextOffset < size`). After release, `client.leases.endedDeviceLogs(id)` answers the whole kept log.

`lease.activity({ offset })` (or `client.leases.activity(id, { offset })`) reads what agents did on the lease, one entry per toolbox call whichever client made it (`{ time, method, path, status, duration_ms, detail }`, secrets redacted and typed text as its length), as `{ entries, nextOffset, size }`: live while the lease is ready, the copy kept at release once it ended. Pass `nextOffset` as `offset` to read only what was added since.

Screen recording on desktops (macOS, Linux), the iOS Simulator, the Android emulator and real phones (screen only): `lease.startRecording({ view })` (`'screen'`, or `'simulator'` for a macOS lease's booted iOS Simulator alone) records on the machine until `lease.stopRecording()`, the lease's end or an hour. Stop answers once the service has kept the MP4 (in S3), as `{ name, started_at, seconds, size_bytes, saved_at, url }`; the lease's `recordings` list every kept one, and its `url` downloads it with the same credentials (also after release).

A real phone rotates with `lease.screen.rotate('landscape')` (the emulator too). `lease.screen.setPosture({ fold?, orientation? })` folds a foldable (`'folded' | 'book' | 'unfolded'`) and/or rotates in one call, the fold first, and answers `{ fold?, orientation?, screen? }`. `lease.capabilities.fold` says whether the phone folds: a fold anywhere else is `UNSUPPORTED_ON_MACHINE` before any request, and nothing rotates.

## Examples

---

### Test a build on a real iPhone in CI

```javascript
import { Client } from '@testmuai/embody-sdk';

const client = new Client(); // LT_USERNAME / LT_ACCESS_KEY from the CI secrets
client.releaseOnExit();

// app: an lt:// app storage ID or an https URL; iPhone builds are re-signed for the phone.
const lease = await client.leases.create({ template: 'real-ios', device: 'iPhone 16', app: process.env.APP_URL, deviceLogs: true });
try {
  await lease.startRecording();
  await lease.apps.launch('com.example.app');
  const home = await lease.look(); // real iPhones have no UI tree: tap by x,y from the screenshot
  await lease.input.tap(home.width / 2, home.height * 0.8);
  const video = await lease.stopRecording();
  console.log('recording:', video.url);
  console.log((await lease.deviceLogs()).text.slice(-2000));
} finally {
  await lease.release();
}
```

Use `template: 'ios-simulator'` (optionally `osVersion`, `device`) for a quick check on every commit, and `real-ios` / `real-android` before a release.

### Drive an app by its UI on the Android emulator

```javascript
const lease = await client.leases.create({ template: 'android-emulator' });
try {
  await lease.apps.install('lt://APP1234567890');
  await lease.apps.launch('com.example.app');
  // Steps stop at the first failure; refs (@e3) come from lease.look() or lease.ui.snapshot().
  await lease.ui.act([{ tap_text: 'Sign in' }, { type: 'alice@example.com' }, { key: 'enter' }]);
  const welcome = await lease.ui.wait({ text: 'Welcome', timeout_ms: 15_000 });
  if (!welcome.ok) throw new Error('no Welcome screen');
} finally {
  await lease.release();
}
```

### Build and test on a cloud Mac

```javascript
import { readFile } from 'node:fs/promises';

const mac = await client.leases.create({ template: 'macos-tahoe', ttlSeconds: 3600 });
try {
  await mac.fs.write('/tmp/app.zip', await readFile('app.zip'));
  const run = await mac.process.exec('cd /tmp && unzip -q app.zip && xcodebuild test -scheme App', { timeoutSeconds: 1800 });
  console.log(run.exit_code, run.stdout.slice(-4000));
} finally {
  await mac.release();
}
```

### Give your own agent a machine

The calls an agent needs are `look` (what is on the screen), `input` / `ui.act` (do something) and `process.exec` (run a command). Wrap them as your framework's tools and keep one lease per task:

```javascript
const lease = await client.leases.create({ template: 'ubuntu' });
const tools = {
  look: async () => lease.look({ maxEdge: 1024 }),
  tap: async ({ x, y }: { x: number; y: number }) => lease.input.tap(x, y),
  type: async ({ text }: { text: string }) => lease.input.type(text),
  run: async ({ command }: { command: string }) => lease.process.exec(command, { timeoutSeconds: 120 }),
};
// … hand `tools` to the agent loop; release the lease when the task ends.
```

### Test your own code without a real machine

`startFake()` (below) runs a local fake of the service, so unit tests need no account and use no credits.

Testing your own code against the fake:

```javascript
import { startFake } from '@testmuai/embody-sdk/fake';

const fake = await startFake({ timings: { queueMs: 5, provisionMs: 20 } }); // port 0
const { username, accessKey } = fake.credentials('alice');
const client = new Client({ baseUrl: fake.url, username, accessKey });
// … fake.inject({ path, status }), fake.expire(id), fake.exhaustCredits(id), fake.machine(id).calls …
await fake.close();
```

The fake also runs as a server: `npx embody-fake` (from a consumer) or `npm run fake` (here) listens on `127.0.0.1:8790` (`FAKE_PORT`, `FAKE_HOST`, `FAKE_QUEUE_MS`, `FAKE_PROVISION_MS`). User `alice` / `fake-access-key-alice` has the full catalog, `bob` an empty one.

## Limits

---

- Desktop VMs have no drag, swipe or long press: `input.swipe` on macOS/Linux is `UNSUPPORTED_ON_MACHINE`.
- Real phones install `lt://` apps and https URLs (iPhone builds are re-signed for the phone), at create (`app`) or later with `lease.apps.install`. A raw `.ipa` is refused client-side. Uploading a local file to app storage is not in the SDK yet.
- Read `lease.capabilities` before relying on a feature: it says whether the machine has a UI tree, exec, files, recording, device logs or fold. Only an iPhone Duo folds (`screen.setPosture({ fold })`).
- Real phones have no shell, files or `exec`, by design.

## More

---

- Docs, skills and the MCP server: [https://github.com/LambdaTest/embody](https://github.com/LambdaTest/embody)
- Issues: [https://github.com/LambdaTest/embody/issues](https://github.com/LambdaTest/embody/issues) (label `area: sdk`)
- License: Apache-2.0

## Lease a Real Phone From a CI Job on a Runner

---

This is how Sandboxes and Runners work together. The job runs on a runner. The SDK leases the phone.

```yaml
jobs:
  phone-check:
    runs-on: embody-2vcpu-ubuntu-2404
    env:
      LT_USERNAME: ${{ secrets.LT_USERNAME }}
      LT_ACCESS_KEY: ${{ secrets.LT_ACCESS_KEY }}
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with: { node-version: 22 }
      - run: npm install @testmuai/embody-sdk
      - run: node phone-check.mjs
```

```javascript
// phone-check.mjs
import { Client } from '@testmuai/embody-sdk';
const client = new Client();
client.releaseOnExit();
const lease = await client.leases.create({
  template: 'real-ios', device: 'iPhone 16', app: process.env.APP_URL, deviceLogs: true,
});
try {
  await lease.startRecording();
  await lease.apps.launch('com.example.app');
  const home = await lease.look();
  await lease.input.tap(home.width / 2, home.height * 0.8);
  console.log('recording:', (await lease.stopRecording()).url);
} finally {
  await lease.release();
}
```

The job uses runner credits and the phone uses sandbox credits, from the same balance. It counts as one runner job and one sandbox session.

## Related Pages

---

- [Setup CLI](/support/docs/embody-setup-cli/)
- [REST API](/support/docs/embody-rest-api/)
- [Runners Quick Start](/support/docs/embody-runners-quickstart/)
