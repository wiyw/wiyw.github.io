---
title: Layer ids and the HEVC parser
date: 2026-12-08
tags: ios, hevc, cve, ipsw
summary: A field note from the 27.0.1 to 27.2 patch diff - multilayer HEVC layer ids are now range-checked.
---

# Layer ids and the HEVC parser

Condensed from the jb-research CVE record for **CVE-2026-112415** (AppleAVD). The advisory is short: an out-of-bounds write, fixed with improved input validation. The interesting part is where the validation landed.

## the shape of it

The affected module is `vid.hevc`. On 27.0.1, multilayer HEVC layer ids are not range-checked, so an out-of-range id goes straight into the plugin's layer table index. 27.2 adds layer id validation.

- layer id `0x3F` is outside the valid range
- 27.0.1 indexes the layer table with it unchecked
- 27.2 rejects it before the index

## how it was confirmed

The harness runs against the virtual device, not a daily driver:

```sh
cd pocs/external/cinder27
LOGDIR=../../../research/logs MACHINE=test bash scripts/sweep-device.sh
python3 ../../../research/automation/summarize.py ../../../research/logs
```

The HEVC layer path triggered and the run completed in 8 ms. A crash is a lead, not a finding; the record keeps the input, the outcome, and the log together.

## what i took from it

A one-line range check is easy to read past in a diff. Ranking updated binaries against the advisory set, then decompiling only the ones that intersect, is what makes a point release legible.

Full record: [research/cves/CVE-2026-112415.md](https://github.com/wiyw/jb-research/blob/main/research/cves/CVE-2026-112415.md)
