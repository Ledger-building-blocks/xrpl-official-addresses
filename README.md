# XRPL Official Addresses

[![tests](https://github.com/Ledger-building-blocks/xrpl-official-addresses/actions/workflows/test.yml/badge.svg)](https://github.com/Ledger-building-blocks/xrpl-official-addresses/actions/workflows/test.yml)

> **Status: Testnet only. Not audited.** These blocks have been attacked on purpose, many times, and every hole found was fixed and written up in the changelog. That is not a security audit, and no outside auditor has reviewed this code yet. Don't put real money through it.

Stop a hacked or fake website from swapping in a thief's address.

## Why this exists

When a website is hijacked (the 2024 wave of domain takeovers hit several well-known crypto projects), the attacker controls everything on it: the page, the address and any file that "proves" the address is real. The only thing they can't fake is the organization's own record on the ledger. This add-on checks an address against that record, and against the website, before anyone sends money.

## What's inside

`blocks/official-addresses.js`: an address is accepted only if all three line up:

1. It's listed in the site's `xrp-ledger.toml`.
2. The account's Domain on the ledger points back to the site.
3. It's in the official list published on the ledger by the organization's **root account**.

The root account must be built into your app, never read from the website, and is itself checked on the ledger. It must be board-controlled with its master key off, and at least 90 days old, which an account made during a takeover can't be. Look-alike domains (mixed alphabets) are refused.

## Quick start

```js
import { verifyAgainstRoot } from "./blocks/official-addresses.js";

const r = await verifyAgainstRoot(client, address, { rootAddress: ROOT_BUILT_INTO_APP, pinnedRoots: [ROOT_BUILT_INTO_APP],
  tomlText, expectedDomain: "your-org.org" });   // the account's Domain is read from the ledger
if (!r.ok) showWarning(r.problems);
```

**For real donations, ask more than one server.** `client` can be `quorumClient([a, b])` from `blocks/ledger-quorum.js`, made of servers run by different people. A single server can lie about every part of this check at once.

## How it's been tested

`npm test`: **148 attacks, all blocked**, and 31 honest checks (website takeovers; a brand-new, single-key or secretly single-key "root"; look-alike domains, including ones written entirely in another alphabet; apps that never built the real root in). The full suite adds poisoned toml files, special-name tricks, timing tests and random-input stress tests.

## Where this can go next

- Wallet integrations that run this check automatically.
- Browser extensions.
- A shared registry of official roots.
- QR codes that carry the root and the address together.

## Part of XRPL Building Blocks

This add-on is one piece of [XRPL Building Blocks](https://github.com/Ledger-building-blocks/xrpl-building-blocks), open tools for putting real-world money flows on the XRP Ledger so anyone can follow a dollar. That repository has every add-on together, the full attack suite, a live Testnet demo, a Testnet test page and the threat model. The watchdog that reads the ledger for warning signs is [Ledger Watch](https://github.com/Ledger-watch/ledger-watch).

**Status:** this is the core, not the finished building. It's tested hard but not yet audited by an outside firm. Use it on Testnet first. Ideas, issues and forks are welcome.

## How this was built

This project was built with AI assistance: the code, tests and attack rounds were written with Anthropic's Claude, directed and reviewed by the maintainer. Every claim in this README is backed by a test you can run yourself with `npm test`. That's the point: you shouldn't have to trust who wrote it, only what the tests show.

## License

Apache-2.0. See `LICENSE`.
