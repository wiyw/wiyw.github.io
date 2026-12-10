---
title: Reading an iOS point-release diff
date: 2026-12-05
tags: ios, ipsw, reverse-engineering
summary: Two IPSWs in, a short list of interesting binaries out. The first-pass loop I keep coming back to.
draft: true
---

# Reading an iOS point-release diff

Notes from the `iPhone17,3` line: 27.0.1 (`24A446`) against 27.2 (`24B119`). This is the loop I keep coming back to. It is a skeleton on purpose - fill the TODOs with real findings before this goes anywhere public.

## 1. Stack the inputs

Both builds have to be local before anything else is interesting. The setup script installs the host toolchain, fetches the pinned IPSWs, extracts the dylibs, and prepares the analysis:

```sh
scripts/setup.sh
```

This is the expensive step. Two IPSWs are ~23 GB, and each extracted tree lands around 18-19 GB. Run it once, keep the trees, and don't delete them to save space unless you want to download them again.

## 2. Diff before you decompile

A raw diff over the extracted trees is mostly noise: new daemons, updated plists, AppOS churn. The generated report is the filter. For this pair the shape was:

| Area | New | Removed | Updated |
| :--- | --: | ------: | ------: |
| filesystem | 78 | 18 | 2006 |
| SystemOS | 0 | 2 | 15 |
| AppOS | 0 | 0 | 11 |
| ExclaveOS | 0 | 3 | 12 |

The kernel moved too:

| iOS | Kernel | Build |
| :-- | :----- | :---- |
| 27.0.1 (24A446) | 27.0.0 | 13432.2.10~2 |
| 27.2 (24B119) | 27.2.0 | 13432.42.3~28 |

236 kexts were updated. That number is not actionable by itself, so it is a map, not a to-do list.

## 3. Pick targets from the advisory, not the diff

Cross the updated binaries against the security advisory content (`public-cves.json` in the repo) before opening a disassembler. A binary that changed and has an advisory entry attached is worth an afternoon. A binary that changed for a string fix is not.

- [ ] pull the advisory entries for this pair
- [ ] map each CVE to a framework / dylib
- [ ] rank by "changed in the diff" and "has a PoC shape I understand"

## 4. Decompile narrow

Zword stays pointed at one binary at a time. Import the dylib, find the function the advisory hints at, and read the pseudocode next to the original instructions:

```sh
scripts/decompile-all.sh   # only when you want the whole tree
```

For a single function I use the MCP flow from `docs/zword.md` instead: `find_function`, then `decompile`, then `xrefs` on anything that looks like the patched call site.

## 5. Confirm on the device

The PoC sweep runs against the virtual device, not my daily driver:

```sh
pocs/external/cinder27/scripts/sweep-device.sh
```

A crash is a lead, not a finding. The interesting part is the honest negative: a malformed input that returns cleanly says the parser is doing its job, and that is worth writing down too.

## TODO

- [ ] replace the tables with the final numbers
- [ ] one section per CVE, with the before/after pseudocode
- [ ] link the generated report instead of pasting all of it

> Keep the firmware local. Scripts and notes only in the repo.
