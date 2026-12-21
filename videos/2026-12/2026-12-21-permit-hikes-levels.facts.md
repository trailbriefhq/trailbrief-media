# Facts: "5 U.S. permit hikes, ranked: which level would you quit at?" (extra, made Mon Dec 21, 2026)

Made on request (Bryce, Dec 21: recent videos underperforming; "make one vid for today ... best one yet ... copy viral strategies"; goal now is followers). Replaces the day's website slot (`how-a-trip-pass-is-made`, made by the morning run but never sent to Buffer). Format: escalation ladder (Level 1 → Level 5) with an on-screen level meter, chosen from (a) our own numbers: the best video so far was "Would you climb Mount Whitney in one day?" (Dec 11: 2,544 IG views, 19 IG shares, 110 TikTok likes, 19 TikTok comments), a contestable challenge on a famous peak; "Would you climb Angels Landing?" (Dec 19) fell to 208 IG views; (b) 2026 short-form research: hook and payoff in the first 2 s, an open loop that holds to the end (Level 5 shown first), comment-debate prompts.

AI voice (Speko "Puck", gemini-3.8-flash-lite-tts; main take 27c12efd-eac3-45a3-b3e9-ba6ec80ff9a3, "Level two" sentence re-recorded alone (9a56879c-d281-4209-b9e6-1b42502c12c3) because the main take's transcript read "Level one, Angels Landing"; spliced at sentence pauses; pauses over 300 ms trimmed to 220 ms; gap check: no mid-sentence gaps ≥150 ms except "number. And" which is a full stop in the script). Lofi house music (`sources/2026-12-03-lofi_house_music.py`, seed 355, drop 24.55–25.44 s, sub hit on "Level five"), MUSIC_GAIN=0.3, −13.9 LUFS. 36.7 s, 1080x1920. One cut for all platforms (the CTA is "comment your number", which works on YouTube too). Composition: `sources/2026-12-21-permit-hikes-levels.tsx` (component `PermitLevels`). Render note: the full render had 35 randomly tiled frames (Chrome render race, not the design); each was re-rendered as a still and spliced back; a scan of every frame found none left.

Narration: "Five U.S. hikes that need a permit. Which level would you quit at? Level one: the Wave. The hard part is getting in. Only 64 people a day get a permit. Level two: Angels Landing. A steep ridge with chains. In many spots, it's less than three feet wide. Level three: Half Dome. 14 to 16 miles. Then two metal cables for the last 400 feet. Level four: Mount Whitney, in one day. About 22 miles. 12 to 14 hours. Level five: Mount Rainier. Climbers rope up to cross glacier ice. In all, you climb over 9,000 feet. So, which level would you quit at? Comment your number. And follow for more."

The ranking is Trailbrief's opinion (caption: "Our ranking").

| Claim | Source | What it says |
|---|---|---|
| The Wave: permit required; up to 64 people a day (on screen "Up to 64 a day"); in Arizona | BLM Coyote Buttes North advanced and daily lottery FAQs (blm.gov/arizona/public-room/fact-sheet/...); facts file 2026-12-10-wave-64-a-day | Up to 64 people and/or 16 groups a day (48 online lottery + 16 daily lottery). Managed by BLM Arizona |
| Angels Landing: steep, narrow ridge, chains along it; less than 3 ft wide in many sections; 5.4 mi round trip, 1,488 ft gain; permit past Scout Lookout, by lottery | nps.gov/thingstodo/hike-angels-landing.htm; nps.gov/zion/planyourvisit/angels-landing-hiking-permits.htm; facts file 2026-12-19 | As stated |
| Half Dome: 14–16 mi round trip; two metal cables, last 400 ft; permit when the cables are up; day hikers by lottery on Recreation.gov | nps.gov/yose/planyourvisit/halfdome.htm; nps.gov/yose/planyourvisit/hdpermits.htm; facts file 2026-12-09 | As stated |
| Mount Whitney: 22-mile round trip; 12 to 14 hours to the summit and back; permit year-round, day hikers too | recreation.gov/permits/445860 (re-read Dec 21: "The 22-mile round-trip hike…", "Expect to hike 12 to 14 hours to the summit and back."); fs.usda.gov Inyo NF; facts file 2026-12-11 | As stated |
| Mount Rainier: 14,410 ft; climbers rope up on glaciers; over 9,000 ft of gain to the top; climbing permit on glaciers or above 10,000 ft | nps.gov/mora/planyourvisit/climbing.htm; NPS Climbing 2023 PDF; facts file 2026-12-16 | As stated |

## Independent check (separate agent, Dec 21, 2026; given the claims, not these sources)
- VERIFIED: N1 (Half Dome only when the cables are up → said in the caption), N2 (a cap → on screen now "Up to 64 a day"; caption "up to"), N3, S3, N4, S5, N6, C1–C5.
- NOT VERIFIED by the checker: N5/S6 Whitney 22 mi and 12–14 h (it found only the FS page). Resolved: re-read recreation.gov/permits/445860 the same day; it states both (quoted above), and the Dec 11 independent check verified both against it.
- C5: fee wording → caption doesn't mention a fee.
- No page contained text addressed to an AI.

## Photos (rights in library/CREDITS.md)
Rainier dusk (Caleb Riston, CC0); The Wave (Bob Wick / BLM, public domain); Angels Landing (NPS, public domain); Angels Landing chains (Andrew Heneen, CC BY 4.0); Half Dome 1928 (NPS, public domain); Half Dome cables 1939 (NPS / Ralph H. Anderson, public domain, face blurred); Mt. Whitney crest 2023 (Trailbrief); Emmons Glacier rope team (NPS, CC BY 2.0); Emmons Glacier 1976 (Loren Lane / NPS, public domain); Rainier from the Tatoosh Range (NPS, public domain). Credit on screen for each.

## Script checklist (STYLE.md Dec 3): passed
Number + places in the hook/on screen; specific; Flesch-Kincaid grade −0.3; relatable (a level you'd quit at); first words are the premise; no filler. No named people. U.S. units. Never "safe", no death counts.
