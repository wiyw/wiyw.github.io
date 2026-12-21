import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'jb-research',
    name: 'jb-research',
    language: 'Python',
    featured: true,
    tagline: 'iOS 27.0.1 → 27.2 patch diffing, CVE analysis, and a virtual iPhone in the loop.',
    description:
      'Research notes and tooling for the iPhone17,3 firmware line. Fetch and extract the IPSWs, diff two releases, decompile the interesting dylibs with Zword, and run CVE harnesses against a vresearch101 virtual device. No firmware or decompiled output is committed: a clone is scripts and docs, and bootstrap regenerates the rest.',
    href: 'https://github.com/wiyw/jb-research',
    links: [{ label: 'diff reports', href: 'https://github.com/wiyw/jb-research-analysis' }],
    topics: ['ios', 'ipsw', 'cve', 'ghidra', 'cutter', 'vphone'],
    meta: [
      ['device', 'iPhone17,3 · vresearch101'],
      ['diff', '27.0.1 (24A446) → 27.2 (24B119)'],
      ['stack', 'ipsw · Zword · Cutter · vphone'],
      ['host', 'macOS 15+ · Apple Silicon'],
      ['disk', '40 GB+ free'],
      ['entry', 'scripts/setup.sh'],
    ],
    pipeline: ['setup', 'fetch IPSWs', 'extract dylibs', 'diff builds', 'decompile', 'device sweep'],
    advisories: [{ cve: 'CVE-2026-112415', component: 'AppleAVD · vid.hevc', fixed: '27.2 (24B119)' }],
    stats: [
      { area: 'filesystem', added: 78, removed: 18, updated: 2006 },
      { area: 'SystemOS', added: 0, removed: 2, updated: 15 },
      { area: 'AppOS', added: 0, removed: 0, updated: 11 },
      { area: 'ExclaveOS', added: 0, removed: 3, updated: 12 },
    ],
  },
  {
    id: 'geohunt',
    name: 'geohunt',
    language: 'Go',
    tagline: 'OSINT image and video geolocation in one Go binary, zero API keys.',
    description:
      'Ranks where a photo, video, folder or social URL was taken using embedded metadata, frame extraction, CPU OCR, an optional local vision model, OpenStreetMap, historical weather and audio Doppler. Local-first: every external tool is optional and it degrades instead of failing.',
    href: 'https://github.com/wiyw/geohunt',
    topics: ['osint', 'geolocation', 'go', 'openstreetmap'],
  },
  {
    id: 'inversionstudios',
    name: 'Inversion Studios',
    tagline: 'Real estate photography and 3D modeling.',
    description:
      'A studio for real estate photography and 3D modeling. The site is inversionstudios.github.io.',
    href: 'https://github.com/InversionStudios',
    links: [{ label: 'inversionstudios.github.io', href: 'https://inversionstudios.github.io' }],
    topics: ['real-estate', 'photography', '3d', 'studio'],
  },
  {
    id: 'resolve-free-suite',
    name: 'resolve-free-suite',
    language: 'Python',
    tagline: 'All-in-one external automation suite for DaVinci Resolve Free on macOS',
    description:
      'Generates OTIO, FCPXML, EDL and SRT outside Resolve and imports them back: beat sync, silence cutting, captions, vertical reframe, proxies, loudness. Built with PyQt6.',
    href: 'https://github.com/InversionStudios/resolve-free-suite',
    topics: ['davinci-resolve', 'pyqt6', 'automation', 'macos'],
  },
  {
    id: 'davinci-auto-marker',
    name: 'davinci-auto-marker',
    language: 'Python',
    tagline: 'Detect beats, drops and song sections, then export timeline markers',
    description:
      'A CLI engine that writes markers for DaVinci Resolve, Final Cut Pro and Premiere Pro as EDL, FCPXML and OTIO. Also the engine under resolve-free-suite.',
    href: 'https://github.com/InversionStudios/davinci-auto-marker',
    topics: ['audio', 'beat-detection', 'davinci-resolve', 'python'],
  },
  {
    id: 'SekaiPop',
    name: 'SekaiPop',
    language: 'QML',
    tagline: 'a project sekai inspired quickshell rice',
    description:
      'A Quickshell desktop rice inspired by Project Sekai: panels, widgets, and pop-flavored colors for Wayland.',
    href: 'https://github.com/wiyw/SekaiPop',
    topics: ['quickshell', 'qml', 'ricing'],
  },
  {
    id: 'unoq-llm',
    name: 'unoq-llm',
    language: 'Shell',
    tagline: 'A Yocto layer for the Arduino UNO Q, tuned for llama.cpp on Adreno 702',
    description:
      'QRB2210 · sysvinit · read-only · USB-SSH image · Adreno 702 + Cortex-A53, tuned for llama.cpp.',
    href: 'https://github.com/wiyw/unoq-llm',
    topics: ['yocto', 'arduino', 'llama.cpp', 'arm'],
  },
]

export const otherRepos = [
  { name: 'jb-research-analysis', href: 'https://github.com/wiyw/jb-research-analysis' },
  { name: 'capplayground', href: 'https://github.com/wiyw/capplayground' },
  { name: 'orbi-app-security-pocs', href: 'https://github.com/wiyw/orbi-app-security-pocs' },
  { name: 'slack-clone', href: 'https://github.com/wiyw/slack-clone' },
  { name: 'sekaipop-omdrop', href: 'https://github.com/wiyw/sekaipop-omdrop' },
  { name: 'Invention-Convention-2026', href: 'https://github.com/wiyw/Invention-Convention-2026' },
]
