---
id: rook-argocd
title: Verify Agent Deployments with Rook and Argo CD
sidebar_label: Argo CD
description: Run Rook as a Kubernetes Job after Argo CD has applied an application and its resources are healthy.
hide_title: false
toc_max_heading_level: 2
slug: rook-argocd/
---

import GithubSamplesCard from '@site/src/component/GithubSamplesCard';

# Verify Agent Deployments with Rook and Argo CD

Rook shows you the evidence behind every verdict, and it tells you when it could not check something instead of guessing. This page runs a reviewed suite against an agent such as refund-desk right after Argo CD deploys it, as a Kubernetes Job.

| | |
|---|---|
| **Who this is for** | A QE engineer or coding agent adding the Rook gate to an Argo CD application |
| **You will be able to** | Make a sync fail unless every listed scenario passes against the deployed agent |
| **Before you start** | The suite passes on your machine. `.testmuai/rook/` and `ci/rook-ci.sh` are committed ([CI/CD](/support/docs/agent-assurance-ci-cd/)). |
| **Needs** | An image registry, `docker`, `kubectl`, the `argocd` CLI, and rights to create a Secret, a PVC and a Job in the application's namespace |
| **Applies to** | Rook 0.1.30 |
| **Spends credits** | Yes, on every full sync, including retries and manual re-syncs |
| **Calls your agent** | Yes, the deployed one. Rook does not undo what the agent does. Sync a test environment. |

> **What this cannot tell you**
> - A failed gate marks the sync failed. It does not roll the deployment back.
> - A selective sync, one that applies only chosen resources, skips hooks. No test ran.
> - A missing evidence folder is not a pass.

<GithubSamplesCard />

## What is the same on every platform

The Job runs `ci/rook-ci.sh`, the shared gate script. Its checks, the verdict policy and the upgrade steps are on [CI/CD](/support/docs/agent-assurance-ci-cd/#gate-script). A coding agent can write these files from the [prompt](/support/docs/agent-assurance-ci-cd/#prompt-led-setup).

The Job is a **PostSync** hook: Argo CD runs it after it has applied the application's resources. A PreSync hook would run before the new agent exists. To block a production rollout, run the gate in an earlier environment.

## What you need

Create these in the application's namespace. Never commit secret values.

| Object | Name | Holds |
|---|---|---|
| Secret | `rook-ci-credentials` | Keys `LT_USERNAME`, `LT_ACCESS_KEY` and `AGENT_TOKEN`. `AGENT_TOKEN` is an example agent secret: change it to match your profile. |
| PersistentVolumeClaim | `rook-evidence` | Evidence, writable by user and group `10001` |

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: rook-evidence
spec:
  accessModes: [ReadWriteOnce]
  resources:
    requests:
      storage: 2Gi
```

This claim uses the default StorageClass. A PVC is storage, not a backup. Save the claim as `rook-evidence-pvc.yaml`. Put the three secret values in a file of `NAME=value` lines, so no key is typed on a command line. Then create both objects and delete the file:

```bash
kubectl create secret generic rook-ci-credentials -n "<namespace>" --from-env-file "<secrets-file>"
kubectl apply -n "<namespace>" -f rook-evidence-pvc.yaml
```

**Expect:** exit code `0` from each.

Edit these values in the Job manifest:

| Name | Value in the file | Set it to |
|---|---|---|
| `image` | `registry.example.com/team/rook-assurance@sha256:REPLACE_IMAGE_DIGEST` | Your image and its digest |
| `ROOK_PROJECT_ID`, `ROOK_AGENT_ID` | `REPLACE_PROJECT_ID`, `REPLACE_AGENT_ID` | The reviewed IDs |
| `ROOK_PROFILE` | `staging` | A profile that reaches the deployed agent by cluster DNS or a routable URL |
| `ROOK_SCENARIO_IDS` | `SC-001,SC-004,SC-014` | Your scenario IDs |
| `ROOK_ALLOW_RULES` | Empty | Permission rules, if your hooks need any |

## Build the image

Save this as `ci/rook.Dockerfile`. [Download the Dockerfile](pathname:///support/resources/rook/rook.Dockerfile). There is no public Rook image. The image has no Node.js and needs none: Rook runs hook scripts with its own runtime.

```dockerfile
FROM debian:bookworm-slim
ARG ROOK_VERSION=0.1.30
RUN apt-get update && apt-get install -y --no-install-recommends \
    bash ca-certificates curl jq tar gzip git \
    && curl -fsSL https://raw.githubusercontent.com/LambdaTest/rook/main/install.sh \
       -o /tmp/install-rook.sh \
    && bash /tmp/install-rook.sh --version "$ROOK_VERSION" --dir /usr/local/bin \
    && useradd --create-home --uid 10001 rook
WORKDIR /workspace
# Build with the reviewed repository root as the context; never COPY personal home state.
COPY --chown=10001:10001 .testmuai/rook/ .testmuai/rook/
COPY --chown=10001:10001 ci/rook-ci.sh ci/rook-ci.sh
# Add only reviewed hook scripts and their runtime dependencies if your profile needs them.
USER 10001
ENV ROOK_ENV=prod ROOK_HOME=/tmp/rook-home
ENTRYPOINT ["bash", "ci/rook-ci.sh"]
```

Build from the repository root, push, and print the digest for the Job manifest:

```bash
docker build -f ci/rook.Dockerfile -t "<registry>/rook-assurance" .
docker push "<registry>/rook-assurance"
docker inspect --format '{{index .RepoDigests 0}}' "<registry>/rook-assurance"
```

**Expect:** exit code `0` from each. stdout of the last: the image name with `@sha256:` and the digest.

Add other runtimes only if your hook scripts call them. Keep credentials and old run folders out of the image.

## Add the PostSync Job

Put this manifest in the path your Argo CD Application renders. [Download the Job manifest](pathname:///support/resources/rook/argocd-job.yaml).

```yaml
apiVersion: batch/v1
kind: Job
metadata:
  name: rook-assurance
  annotations:
    argocd.argoproj.io/hook: PostSync
    argocd.argoproj.io/hook-delete-policy: BeforeHookCreation
spec:
  backoffLimit: 0
  activeDeadlineSeconds: 1800
  template:
    spec:
      restartPolicy: Never
      automountServiceAccountToken: false
      securityContext:
        runAsNonRoot: true
        runAsUser: 10001
        runAsGroup: 10001
        fsGroup: 10001
      containers:
        - name: rook
          # Build this image from the reviewed suite; replace with your registry and digest.
          image: registry.example.com/team/rook-assurance@sha256:REPLACE_IMAGE_DIGEST
          imagePullPolicy: IfNotPresent
          securityContext:
            allowPrivilegeEscalation: false
            capabilities:
              drop: [ALL]
          resources:
            requests:
              cpu: 250m
              memory: 256Mi
            limits:
              cpu: '1'
              memory: 1Gi
          env:
            - name: POD_UID
              valueFrom:
                fieldRef:
                  fieldPath: metadata.uid
            - name: ROOK_RESULTS_DIR
              value: /evidence/$(POD_UID)
            - name: ROOK_RUN_NAME
              value: argocd-$(POD_UID)
            - name: ROOK_PROJECT_ID
              value: REPLACE_PROJECT_ID
            - name: ROOK_AGENT_ID
              value: REPLACE_AGENT_ID
            - name: ROOK_PROFILE
              value: staging
            - name: ROOK_SCENARIO_IDS
              value: SC-001,SC-004,SC-014
            - name: ROOK_ALLOW_RULES
              value: ''
            - name: LT_USERNAME
              valueFrom:
                secretKeyRef:
                  name: rook-ci-credentials
                  key: LT_USERNAME
            - name: LT_ACCESS_KEY
              valueFrom:
                secretKeyRef:
                  name: rook-ci-credentials
                  key: LT_ACCESS_KEY
            - name: AGENT_TOKEN
              valueFrom:
                secretKeyRef:
                  name: rook-ci-credentials
                  key: AGENT_TOKEN
          volumeMounts:
            - name: evidence
              mountPath: /evidence
      volumes:
        - name: evidence
          persistentVolumeClaim:
            claimName: rook-evidence
```

| Line | Why it is there |
|---|---|
| `backoffLimit: 0` | Kubernetes does not retry a paid test. Argo CD sync retries still start new runs. |
| `BeforeHookCreation` | The old Job is replaced on the next sync. Evidence on the PVC stays. |
| `ROOK_RESULTS_DIR: /evidence/$(POD_UID)` | Each attempt writes its own folder |
| `automountServiceAccountToken: false` | Hook scripts get no Kubernetes API token |

## Trigger the first run

This calls the deployed agent and spends credits. Run a full sync, then wait for the Job:

```bash
argocd app sync "<app-name>"
kubectl wait --for=condition=complete job/rook-assurance -n "<namespace>" --timeout=1800s
```

**Expect:** exit code `0` from `kubectl wait`: the gate passed. A non-zero exit code: the Job failed or timed out.

## Check it worked

Read the log of the `rook` container:

```bash
kubectl logs job/rook-assurance -n "<namespace>" | grep 'Rook release gate passed.'
```

**Expect:** exit code `0`. Without `grep`, a passing log ends like this Example, with illustrative counts:

```text
Pass: 3 | Fail: 0 | Unable to Verify: 0
Unjudged: 0 | Not run: 0 | Unrunnable: 0
Run ID: <run-id>
Rook release gate passed.
```

A failing Job fails the sync operation. Its log ends with `rook run exited 2; the gate stays closed.` for a `Fail`, with the count lines alone for another blocked count, or with `Rook command failed (exit <n>)`.

Evidence is in `/evidence/<pod-uid>/` on the PVC: `run.json`, `report.json` and `evidence.tar.gz`. Read it through a backup or a read-only maintenance pod: `kubectl exec` does not work on a finished pod.

## If it goes wrong

| You see | Fix |
|---|---|
| The hook never starts | Check application health and the hook annotation. A selective sync skips hooks. |
| The image cannot be pulled | Replace the example registry and digest, and give the namespace pull access |
| The pod stays pending | Check that the PVC is bound and its access mode fits |
| Permission denied on `/evidence` | Check volume ownership and the storage driver's `fsGroup` support |
| The agent cannot be reached | Point the profile at the deployed service, not at `localhost` |
| The sync failed after rollout | The new version may still be running. Use your own rollback process. |
| The pod was killed, no archive | Keep the partial JSON and logs. It is not a pass. |

## Open the results

Unpack `evidence.tar.gz` at the root of a checkout and run `rook ui --local`, or open [rook.lambdatest.com/projects](https://rook.lambdatest.com/projects). See [Choose your UI](/support/docs/rook-web-ui/#choose-your-ui).

<img loading="lazy" src={require('../assets/images/rook/rook-local-evidence.png').default} alt="Local Rook Artefacts drawer listing the evidence files saved for one scenario" width="1440" height="900" className="doc_img"/>
