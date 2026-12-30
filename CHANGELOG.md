# Changelog

Every fix here was found by a round of deliberate attacks against the code, run after the previous round's fixes. Holes are listed only after they're fixed, and each fix comes with a test that proves it.

## Round 85 (December 30, 2026): five AIs read it side by side

Every finding was tried on the code as it was before anything was changed. Several were wrong or already covered, and nothing was changed for those.

**Official addresses** (13 attacks, 11 got through before; 4 honest checks)

- **The page said what the account's Domain was.** `verifyAgainstRoot` now reads it from the ledger. `ledgerDomainHex` is ignored.
- **Nothing checked which network the server was on.** A Testnet list could have passed for the main network. The server must be on the network you name (`networkId` for any other network).
- **A root that was deleted and made again** kept its old history, so it passed as old. And its age was measured with this device's clock.
- The root's settings, signers and history must come from a validated ledger.
- Text inside a long description in the website's file could be read as an account.
- One claim was checked on the real ledger and was wrong: the newer API does give a transaction's date.

**One server can still lie about everything at once.** `ledger-quorum.js` is included now: pass `quorumClient([a, b])`, made of servers run by different people, wherever a client goes. Tested with one honest and one lying server.

## Shared helpers brought up to date (December 30, 2026)

Five AIs reviewed other add-ons that use the same helper files. What they found there is fixed here too, before this add-on gets a review of its own. The attacks are in the tests of the add-on each was found in; this add-on's own tests all pass with the new files.

- **Several servers and a flooded history.** Read through two or more servers, an account whose history strangers had filled could not be read through its own chain. It can now (`own-chain.js`).

## Round 84 (December 2026): the first outside review by a second AI

A second AI (not the one that wrote this code) was given the add-on cold and asked to break it. It read the code, wrote its own attacks, ran them, and then switched checks off one at a time to see whether the tests noticed. Several attacks got through, and many single checks could be switched off without any test in this add-on noticing. All of that is fixed here, and each fix is a test that fails on the old code. This entry covers what could be read from the review's summary; its full report may add more.

**Official addresses**

- **A revoked address could come back to life.** The finder of the newest official list read only the first memo of each transaction, took the first list in whatever order the server sent the history, and accepted entries that weren't validated or carried no result. Now every memo and every page is read, the newest list is chosen by its place on the ledger, and only a validated success counts.
- An empty expected domain used to "match" an account with no Domain at all.
- The two headline checks (listed in the organization's file; the account's Domain matches) each have their own tests now; before, every test passed both at once, so either could have been deleted unnoticed.

Every check in this add-on's own code now has a test that notices if it is switched off (re-run after the fixes: all noticed, apart from ones that give the same answer either way). The shared sending code also refuses a fee that isn't a plain whole number of drops.

**Official addresses (from the full report)**

- **One account listed three times passed as a board of three**, and a signer with weight 0 was counted as a person. Signers are counted as different accounts that can actually sign.
- **A read that failed threw an error instead of answering no** (a flooded history with no own-chain to fall back on, or two lists that can't be told apart). `verifyAgainstRoot` now answers with the reason.
- **The website file's keys were read in any letter case**, so `ADDRESS = "..."` counted as a listing that every standard reader would skip. Keys are case-sensitive now, as the file format says. **This changes behaviour** for a file that writes its keys in capitals.
- Each remaining leg of the check (master key off, a list was published, the list came from the root itself, the network filter) has its own test.

## Packaging: the README's test counts now check themselves

- `npm test` now runs `scripts/run-tests.mjs`, which runs every test file, counts the attacks blocked and the honest-use checks that ran, and fails if the README states different numbers. An outside reviewer found several READMEs had fallen behind the tests; with this, a README that is off fails the build.
- README counts corrected to what the tests run. `package.json` has a description and homepage.

## Round 81 (December 2026): a stranger can fill your history

Measured on Testnet: DepositAuth and the DisallowIncoming flags block a stranger's checks, trust lines and payment channels, but not their escrows or credentials, which still land in your account's history for only the fee. A check that reads the whole history and stops at a page limit could be stopped for everyone that way. 16 attacks; 12 got through before the fix.

The fix is a second way to read an account's own transactions (`blocks/own-chain.js`, `blocks/own-newest.js`). An account that turns on AccountTxnID tracking (SetFlag 5) as its first transaction links every later transaction of its own to the one before it. When a history is too long to page, the blocks walk that chain backwards from the live account, recompute every hash, require each sequence to be one below the last, and stop only at the transaction that started the chain. A stranger's transactions are not on it, so a flood no longer matters. An account that never started the chain still fails closed, as before.

Now read this way when the history is long: whether a proposal ran and when it was posted, votes, recipients, trades and outflows in the governance gate; lapsed board members (a walked chain proves silence; an unreadable one still counts the member as present); the official address list; a publisher's history in the treasury triggers; proof history, a reused escrow secret and earlier attestations in proof escrow; and a payer's earlier payment for the same proof.

Two checks depend on transactions that other people sent, which aren't on the account's own chain. When the history is too long to search, they refuse rather than guess: a second escrow for the same delivery once another escrow has closed, and the partner's side of the payout check.

Mutation checks: each new fallback and the chain's hash and start checks were switched off one at a time; a test failed every time.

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
