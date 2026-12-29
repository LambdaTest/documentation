---
id: embody-runner-images
title: "What Software Is on TestMu Embody Runner Images?"
sidebar_label: "Images and Software"
description: "Runner images follow GitHub's images closely, so most workflows run unchanged. This page lists what differs today and the step that fixes each one."
keywords:
  - testmu embody
  - testmu embody images and software
  - github actions runners
  - runs-on label
url: https://www.testmuai.com/support/docs/embody-runner-images/
site_name: TestMu AI
slug: embody-runner-images/
canonical: https://www.testmuai.com/support/docs/embody-runner-images/
---

# What Software Is on TestMu Embody Runner Images?

Runner images follow GitHub's images closely, so most workflows run unchanged. This page lists what differs today and the step that fixes each one.

## Ubuntu 24.04 and 26.04

---

Of about 140 command-line tools compared with GitHub's `ubuntu-24.04`, versions are the same or newer and two are missing. The differences found:

| What | On our runner today | Who meets it |
| --- | --- | --- |
| `bc` | Not installed | Scripts that calculate, such as a coverage limit |
| `tmux` | Not installed | Tests of terminal programs |
| `awk` | `mawk`, not `gawk`. `gensub` is missing | Release and version scripts |
| `en_US.UTF-8` locale | Not generated | Tests with dates, money or sorting, Postgres `createdb --locale` |
| `mkfs.btrfs` | Not installed | Builds of disk images |
| `systemctl --user` | No user session | Tests of user services |
| Overlay mount inside the workspace | Fails. The workspace is on an overlay itself | Builds of images and Linux systems |

Until the image is updated, add this as the first step for the first five:

```yaml
- name: Match GitHub's image
  run: |
    sudo apt-get update
    sudo apt-get install -y bc gawk tmux btrfs-progs
    sudo locale-gen en_US.UTF-8
```

For an overlay mount, do the build under `/tmp` instead of the workspace.

## macOS

---

| What | On our runner today | Fix |
| --- | --- | --- |
| `node` | Not found | Add `actions/setup-node` |
| `pod` (CocoaPods) | Not found | Add a step: `gem install cocoapods` |

```yaml
- uses: actions/setup-node@v5
  with: { node-version: 22 }
- run: gem install cocoapods && pod install
```

Switch Xcode versions with `xcode-select` or `DEVELOPER_DIR`, as on GitHub's runner.

## Check a Machine Yourself

---

```yaml
- run: |
    nproc
    cat /etc/ci-image-line     # 2404 or 2604
    uname -m                   # x86_64 or aarch64
```

## Docker

---

- Docker is installed on Ubuntu runners. Service containers and `docker compose` work as on GitHub.
- Steps run as a normal user with `sudo`, as on GitHub's runners. They do not run as root.
- Docker images stay between jobs. Each Ubuntu job starts with the images the repository's last run pulled or built, with no workflow change. See [Caching and Disks](/support/docs/embody-runner-caching/).
- Jobs on one host share Docker Hub's limit for pulls without sign-in. Sign in so your pulls count against your own account:

```yaml
- uses: docker/login-action@v3
  with:
    username: ${{ vars.DOCKERHUB_USERNAME }}
    password: ${{ secrets.DOCKERHUB_TOKEN }}
```

## Related Pages

---

- [Troubleshooting](/support/docs/embody-runner-troubleshooting/)
- [Migrate and Roll Back](/support/docs/embody-runner-migrate/)
