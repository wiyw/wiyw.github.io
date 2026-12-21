---
title: 'geohunt: one binary, zero API keys'
date: 2026-12-20
tags: go, osint, architecture, reverse-engineering
summary: How geohunt turns media into ranked locations, and the parts that fought back - pure Go SQLite, EXIF that lies, and a VLM that must never win an argument.
---

# geohunt: one binary, zero API keys

geohunt takes a photo, video, folder of media or social URL and ranks where it could have been taken. No API keys, no mandatory service. This is the architecture, then the parts that fought back.

## The shape

One engine, three frontends: a headless CLI, a Bubble Tea TUI, and an optional Fyne desktop window. The pipeline reports progress through a callback, so all three share exactly the same behaviour.

```
image / video / URL
  -> ingest -> metadata -> frames -> audio -> OCR -> VLM
  -> solvers -> ranking -> hints -> report
```

Four rules hold it together:

- **Zero API keys.** Only keyless services: OpenStreetMap Nominatim and Overpass, Open-Meteo, public OSM tiles, and a local Tachyon server or local models when they run.
- **Nothing is mandatory.** Every external binary and network service is an optional capability. Missing pieces remove a stage or switch it to a fallback; they never abort a scan.
- **Accuracy is presented honestly.** Every candidate carries a confidence *and* an uncertainty radius.
- **One engine, three frontends.** No second implementation hiding in the GUI.

## Ranking is precision-weighted

A candidate is not just a point and a score:

```go
type Candidate struct {
    Source       string  // metadata, ml, phone, text, nominatim, overpass, tachyon, solar
    Name         string
    Country      string
    Region       string
    Lat, Lng     float64
    Confidence   float64
    RadiusMeters float64
    Reasoning    string
}
```

Ranking uses `Confidence * radiusWeight(RadiusMeters)`, where a candidate within 200 m keeps full weight and a country-level one is multiplied down to 0.45. Typical radii: embedded GPS 15 m, a tight OSM intersection 30-120 m, Tachyon 150 m, a Nominatim POI 400-800 m, a city 10 km, a country centroid 500 km. The point: a country centroid can never be displayed like a street address.

## What fought back

### Zero keys is a design constraint, not a slogan

Most image-geolocation writeups lean on paid vision APIs or reverse image search. Google Lens has no official API, and the services that return Lens results scrape it. Wiring up an unofficial scraper would break the zero-key promise, the terms of service, and constantly. Everything instead comes from keyless sources or models the user runs locally. The coverage is honest rather than magical: the report links Street View, Apple Look Around, OSM, Mapillary and KartaView so a human can do the visual confirmation the tool cannot.

### Pure Go everywhere, including SQLite

The project must cross-compile to macOS, Linux and Windows with `CGO_ENABLED=0`, but SQLite is a C library and the desktop toolkit is not pure Go. The fix was `modernc.org/sqlite` for storage and Fyne behind a `gui` build tag. All five targets build without CGO; the GUI is opt-in, and a stub explains the difference at runtime.

### Media formats are a minefield

ffmpeg 9 removed `-vsync`, older builds know nothing about `-fps_mode`, so the extractor tries both and then neither. A printf pattern like `scene_%04d.jpg` is not a glob, so frame matching uses `scene_*.jpg`. A clip with no scene cut made ffmpeg exit non-zero before the first-frame fallback ran; the error is now remembered and the fallback still executes. HEIC cannot be decoded by the Go standard library, so it goes through libvips, macOS `sips`, or an embedded exiftool preview, in that order. And the 90-second audio cap that was meant to bound CPU silently cut off a second flyover; extraction is windowed now.

### EXIF is a claim, not a fact

A Chinese sign in a photo does not mean the photo was taken in China. An early version demoted a perfectly good GPS fix below a text guess because of that. GPS is now range-checked (Null Island included), cross-checked against photo time, annotated on conflict instead of silently demoted, and always ranked by precision.

### "Only giving country"

Text and phone candidates anchored at country centroids had confidence comparable to real POI matches. The uncertainty radius fixed the ranking, and a refinement pass snaps coarse candidates to tight OSM intersections: 800 m, then 80 m, then 30 m.

### The VLM is optional, slow and inconsistent

Ollama and LM Studio speak different APIs, models are often not pulled, and frames disagree. geohunt auto-detects the endpoint, parses strict JSON with a tolerant extractor, majority-votes country and city across frames, and uses the model as a judge only at the highest effort level with a bounded nudge. It can no longer silently override hard evidence.

### OSM is rate-limited and flaky

Nominatim gets about one request per second through a global mutex, with SQLite caching the answers. Overpass needed an `Accept: application/json` header. One public mirror answered with an HTML error page, another was at capacity, so the client retries with backoff, rejects non-JSON, and names the failing endpoint.

### Acoustic aircraft geolocation, with honest limits

Doppler from a passing aircraft gives motion, not a location. geohunt tracks the tone, derives speed and closest-approach distance, then ring-votes against local ADS-B archives with a silence constraint. A single event gives a ring; two from different directions intersect. Terrain elevation is not applied, and there is no keyless historical ADS-B API, so the archive is supplied by the user. The impressive-looking accuracy figure in the source video is the author's claim, not something geohunt reproduces.

## Testing what CI cannot run

The TUI is validated in a PTY harness that answers terminal queries, because Bubble Tea waits for cursor and colour reports a plain pipe never sends. The GUI runs headlessly, including map projection, pin drawing, dragging, zoom anchoring and hit-testing. Doppler and ADS-B search are checked against synthetic data with known truth. Several test failures turned out to be bugs in the tests, which is its own lesson: validate the validator.

More detail lives in `docs/architecture.md` and `docs/challenges.md` in the repository.
