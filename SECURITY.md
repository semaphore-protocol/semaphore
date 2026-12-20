# Security Policy

## Reporting a vulnerability

**Please do not report security vulnerabilities through public GitHub issues, discussions, pull requests or community channels (e.g. Telegram).**

Report them privately through GitHub's [private vulnerability reporting](https://github.com/semaphore-protocol/semaphore/security/advisories/new):

1. Go to the [Security tab](https://github.com/semaphore-protocol/semaphore/security) of this repository.
2. Click **Report a vulnerability**.
3. Fill in the form with as much detail as you can.

A helpful report includes:

-   The affected package(s) and version(s) (e.g. `@semaphore-protocol/contracts@4.14.5`).
-   The type of issue (e.g. soundness bug in a circuit, proof forgery, double-signaling, nullifier or identity leak, access control issue in a contract).
-   Step-by-step instructions or a proof of concept to reproduce it.
-   The impact, and how an attacker could exploit it.
-   Any suggested fix or mitigation, if you have one.

## What to expect

-   We will acknowledge your report within **5 business days**.
-   We will keep you updated as we investigate and work on a fix.
-   Once the issue is resolved (or, for unmaintained versions, confirmed), we will publish a [GitHub Security Advisory](https://github.com/semaphore-protocol/semaphore/security/advisories) and credit you, unless you prefer to remain anonymous.

Please give us a reasonable amount of time to fix the issue before disclosing it publicly.

## Supported versions

| Version | Status         | Security reports | Security fixes |
| ------- | -------------- | ---------------- | -------------- |
| 4.x     | Maintained     | ✅               | ✅             |
| 3.x     | Not maintained | ✅               | ❌             |
| < 3.0   | Not maintained | ❌               | ❌             |

Security fixes are only released for v4. We still accept reports for v3, since it may still be in use. If a vulnerability affects v3, we will publish an advisory so users know about the risk, but we will not release a patched v3 version. If you are on v3, we recommend [upgrading to v4](https://docs.semaphore.pse.dev/).

## Scope

This policy covers the code in this repository, including:

-   Circuits (`packages/circuits`)
-   Smart contracts (`packages/contracts`)
-   JavaScript libraries (`packages/core`, `packages/identity`, `packages/group`, `packages/proof`, `packages/data`, `packages/utils`, `packages/hardhat`)
-   CLI and templates (`packages/cli`, `packages/cli-template-*`)
-   Subgraph (`apps/subgraph`)

Third-party dependencies (e.g. snarkjs, circomlib, zk-kit) are out of scope. Please report issues in them to their maintainers. If such an issue affects Semaphore, you are welcome to report it here as well.

## Audits

Previous audit reports are listed in the [documentation](https://docs.semaphore.pse.dev/#audits).
