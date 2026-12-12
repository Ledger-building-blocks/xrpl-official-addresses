# Changelog

Every fix here was found by a round of deliberate attacks against the code, run after the previous round's fixes. Holes are listed only after they're fixed, and each fix comes with a test that proves it.

## Round 76 (December 2026): the build and publish setup

The code can be perfect and still be poisoned on its way to users (the April 2025 xrpl.js package backdoor is exactly this). The setup was already right, but nothing checked it, so 7 kinds of tampering would have gone unnoticed. A new check (`test/attacks76.test.js`, also in every add-on repository) now runs with every test and fails on any of them:

- a dependency not pinned to one exact version, or an install script in package.json;
- a lockfile entry without an integrity hash, or downloaded from anywhere but the npm registry;
- a test workflow that isn't read-only, uses secrets, runs on `pull_request_target`, installs with scripts on, keeps the checkout token, or uses a third-party action.

Also this round: every repository now runs its full test suite automatically on each push (read-only), and GitHub's dependency alerts, secret scanning with push protection and private vulnerability reporting are on.

## Round 62 (December 2026): official addresses, second pass

A patient attacker with an old, multisig "root" of his own tried 7 ways to get a thief's address accepted. 6 got through before the fix; all 7 are blocked now (`test/attacks62.test.js`).

- **Whole-script look-alike domains.** A domain written entirely in Cyrillic ("рау.org" for "pay.org") or in full-width letters wasn't "mixed", so it passed. Now any character outside plain ASCII letters, digits, hyphens and dots is refused.
- **No root built into the app.** If an app didn't pin the real root, a hijacked site could name its own. Now nothing is accepted without a pinned root.
- **One key hiding behind a board.** A root with a regular key, or with one signer whose weight alone meets the quorum, looked like a board. Now both are refused: the check counts how many *people* it really takes to sign.

## 0.1.0 — first release (December 2026)

The core of this add-on (official-addresses), after 61 rounds of attacks on the whole collection.

- Every round (what was tried, how much got through before the fix, and what now blocks it) is in [`docs/threat-model.md`](docs/threat-model.md), under "Attacks we ran, and what we fixed".
- This repository's own tests (`npm test`) are the rounds that target these blocks; the full suite (613 attacks, all blocked, plus 137 honest-use checks) is in [xrpl-building-blocks](https://github.com/Ledger-building-blocks/xrpl-building-blocks).

Future rounds are added at the top of this file.
