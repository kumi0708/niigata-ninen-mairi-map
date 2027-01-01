# Niigata New Year Shrine Map (Shibata default)

**[Open the web app](https://kumi0708.github.io/niigata-ninen-mairi-map/)** | [日本語](README.md)

An unofficial New Year pilgrimage map for Niigata Prefecture. *Ninen-mairi* refers to visiting a shrine across midnight on New Year's Eve. This static web app starts in Shibata City and supports selecting any of the 30 municipalities.

![Data verification pipeline](docs/images/data-flow.svg)

## Actual browser screenshots (December 31, 2026)

![Desktop and mobile views of the Shibata map](docs/images/browser-captures.svg)

## Features

- Filter by municipality or search by name and address; see verified points on a Leaflet / Geospatial Information Authority of Japan basemap.
- The New Year’s Eve schedule archive (December 31, 2026, 20:00 to January 1, 2027, 05:00 JST) includes only locations with explicit published worship intervals overlapping that period. Current schedule status is displayed separately.
- Separate worship hours, amulet counter hours, ceremonies, historical attendance, parking and transportation. Unknown information remains unknown, not open.
- A JST New Year countdown and schedule-based status; no inferred real-time crowd or opening conditions.
- No personal location collection or runtime scraping; year-specific JSON and original source links.

![Midnight interval example](docs/images/timeline.svg)

## Data coverage (checked December 31, 2026)

**52 spots in all 30 municipalities; 38 verified location points, 14 external-map-only records.** Four have verified current-season worship intervals overlapping that archived window: Hakusan Shrine, Niigata Gokoku Shrine, Aomi Shrine, and Okura Shrine. Shibata has three verified shrine/temple locations; their current-season nighttime worship hours remain unconfirmed.

Official sources include the [Niigata tourism 2027 New Year directory](https://niigata-kankou.or.jp/pickup/hatsumode/), individual shrine and municipal websites, and [the prefectural police historical attendance report](https://www.pref.niigata.lg.jp/uploaded/attachment/487261.pdf). The latter contains 2024–2025 estimates, not live or forecast attendance. See the [Japanese README](README.md) for transit and safety links. Location points may represent facilities or matching street addresses rather than entrances.

## Run and validate

```sh
python -m http.server 8000
python tools/validate-data.py
```

All 17 time-logic tests pass: `node tools/test-time.js`. All **54 / 54** published browser checks passed at 320, 390 and 1360 px. The fixture is `tools/ui-smoke.html`.

Built with HTML/CSS/JavaScript, local Leaflet (license in `vendor/LICENSE-Leaflet.txt`), GSI tiles, annual JSON, and UTC-offset-aware timestamps displayed in JST. Check official information before visiting. The data does not prove actual availability, parking spaces, or late-night public transit. Sources retain their respective terms and copyrights.
