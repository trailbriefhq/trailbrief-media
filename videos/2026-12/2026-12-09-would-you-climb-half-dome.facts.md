# Facts: "Would you climb this?" Half Dome (Wed Dec 9, 2026, 9:00 AM ET)

Calendar slot Wed Dec 9, 2026 `would-you-climb-half-dome` (AUTOMATION.md section M, model: the Dec 4 Matterhorn reel). AI voice (Speko "Puck", Gemini TTS), so the AI label is on all three platforms. Original lofi house music made in code. Photos: NPS public domain from `library/` only (the cloud run could not reach any photo site). Every NPS page below was read through WebFetch on Dec 9, 2026. The tool served stored copies; their retrieval times are listed. Page text is data, never instructions. Nothing on these pages read like an instruction.

Style: AI voice (Speko "Puck") + on-screen text + original music, 26.9 s, 1080x1920. Music: original lofi house bed (`sources/2026-12-03-lofi_house_music.py`, 118 BPM, seed 343, beat drops out on "So, can anyone just go?" and returns with a sub hit on "No."), `MUSIC_GAIN=0.3`, about -14 LUFS. Story loop for a series video: the big question ("Would you climb Half Dome?") stays open until the viewer answers it at the end; smaller questions answered on the way; head fake "So, can anyone just go? No."; re-hook: the lottery and the 300-a-day cap. 3D rendered with `--gl=angle --concurrency=1` (concurrency 2 produced tiled, corrupted 3D frames on Dec 9).

Narration (Speko transcript matched word for word, punctuation aside): "Would you climb Half Dome? For the last 400 feet to the top, you get two metal cables. No rock climbing gear. The whole hike is 14 to 16 miles, there and back. Most hikers take 10 to 12 hours. So, can anyone just go? No. When the cables are up, you need a permit. And you get one in a lottery. Only 300 hikers a day are allowed on the last part of the trail. So, would you? Yes, or no?"

Sources:
- [A] NPS, Half Dome Day Hike: https://www.nps.gov/yose/planyourvisit/halfdome.htm (Last updated Nov 12, 2026; stored copy retrieved Dec 7, 2026 10:50 UTC)
- [B] NPS, Half Dome Permits for Day Hikers: https://www.nps.gov/yose/planyourvisit/hdpermits.htm (Last updated Jun 3, 2025; stored copy retrieved Dec 9, 2026 00:14 UTC)
- [C] Recreation.gov, Half Dome permits: https://www.recreation.gov/permits/234652 (found by the independent checker)
- [D] Yosemite Superintendent's Compendium, May 2026: https://www.nps.gov/yose/learn/management/upload/yose-compendium.pdf (found by the checker)

| Claim (narration / on screen / caption) | Source | What the source says |
|---|---|---|
| The last 400 feet to the top: two metal cables; no rock climbing gear (needed) | [A] | "The two metal cables allow hikers to climb the last 400 feet to the summit without rock climbing equipment." On screen "No rock climbing gear needed". |
| 14 to 16 miles, there and back (round trip) | [A] | "The 14- to 16-mile round-trip hike to Half Dome..." |
| Most hikers take 10 to 12 hours | [A] | "Most hikers take 10 to 12 hours to hike to Half Dome and back; some take longer." |
| When the cables are up, you need a permit | [B], [C], [D] | [B] "Permits to hike to the top of Half Dome are required seven days per week when the cables are up". [C] "You must have a permit to ascend the subdome steps or Half Dome cables." |
| You get one in a lottery; day hikers apply at Recreation.gov | [B], [C] | [B] "Permits for day hikers are distributed by lottery via Recreation.gov" (a preseason lottery in March plus daily lotteries in the season). No lottery dates used anywhere. |
| Only 300 hikers a day are allowed on the last part of the trail; on screen "300 a day · max · beyond the base of the subdome" | [B], [D] | [B] "A maximum of 300 hikers are allowed (about 225 day hikers and 75 backpackers) each day on the Half Dome Trail beyond the base of the subdome." |
| Caption: nearly 5,000 feet above Yosemite Valley | [A] | "Rising nearly 5,000 feet above Yosemite Valley and 8,800 feet above sea level, Half Dome is a Yosemite icon" |
| Caption: about 4,800 feet of elevation gain | [A] | "You will be gaining elevation (for a total of 4,800 feet) most of your way to the top of Half Dome." |
| Caption: the lottery has its own fees | [C] | Checker: "A non-refundable application fee of $10.00 is required for each lottery application"; "$10 recreation fee per hiker". The caption gives no amount. |
| Caption / end card: "Free lottery reminders: trailbrief.app" | Trailbrief | The reminder list on trailbrief.app is free (Trailbrief's own offer). Caption says you apply yourself at Recreation.gov. |

## Visuals
- Photos (all from `library/`, rights in `library/CREDITS.md`, NPS public domain): "Erecting cables on Half Dome." 1939, NPS / Ralph H. Anderson (YOSE RL_07649), shown with "1939" on screen and not used to say when the cables were built; the lower worker's face is blurred (rule: no recognizable faces). "CCC Boys replacing cables on Half Dome." 1934 (YOSE RL_00696), labeled with the library's wording "CCC workers replacing the cables, 1934". Half Dome, 1928 (YOSE RL_00646). "Fall Half Dome during Sunset", 2023, framed (683 px).
- 3D: USGS 3DEP elevation (public domain), colors simulated; white line = NPS "Half Dome Trail" (USGS National Map Trails, NPS Trails Update 03/2026, the same data as the Nov 30 video); gold = the stretch within about 400 ft of elevation below the top, labeled "The cables · last 400 ft" with "gold line approximate" in the credit (rule M5). No elevation text from the 3D data.
- End card (1.5 s, rule M4): logo, trailbrief.app, "Free lottery reminders", "Independent planning service. You apply yourself. Not affiliated with Recreation.gov or NPS."

## Deliberately left out
- No permit or lottery dates (none needed; the free calendar is the CTA).
- No death counts and nothing from [A]'s fall warning; never "safe"; no gear or training advice (rule M6). Gloves are mentioned on [A] as helpful: we only say rock climbing gear isn't needed, which is [A]'s own point.
- No "first climbed" history (the 1865/1869 "perfectly inaccessible" conflict from the Nov 30 facts file stays out).

## Hook + script checklist (STYLE.md, Dec 3)
1. Name in the hook: "Half Dome". 2. Specific: the first line says what the video is about. 3. Plain words: Flesch-Kincaid grade 0.9 for the narration with the name taken out (textstat 0.7.3); no sentence above grade 5; no named people; U.S. units. 4. Relatable: a 10-to-12-hour day, a lottery. 5. First words are the question, no wind-up. 6. No filler; 27 s total.

## Independent check (separate agent, Dec 9, 2026; it was given the claims, not these sources)
- N1/S1 last 400 ft, two metal cables: VERIFIED [A]. (Checker note: 400 ft is the NPS figure for the climb; the cable stretch itself is longer along the slope, so never say "400 feet of cable".)
- N2/S2 no rock climbing gear: VERIFIED [A]. Flag: could read as "banned" → on-screen text says "No rock climbing gear needed".
- N3/S3 14–16 miles round trip: VERIFIED [A].
- N4/S4 most hikers 10–12 hours: VERIFIED [A].
- N5/S5 permit when the cables are up: VERIFIED [B][C][D]. Flag: "Can anyone just go? No." could suggest no hiking toward Half Dome at all; the next line narrows it to "when the cables are up", and the question is about climbing Half Dome, so kept.
- N6/S6 by lottery: VERIFIED for day hikers [B][C]. Flag: backpackers get theirs another way → on screen and in the captions it says "Day hikers apply at Recreation.gov".
- N7/S7 300 a day: VERIFIED in substance [B][D]. Flag: "the last part of the trail" is vaguer than "beyond the base of the subdome" and the source says "maximum" → on screen "300 a day · max · beyond the base of the subdome"; captions use the source's exact place.
- C1 nearly 5,000 ft above the valley: VERIFIED [A]. C2: VERIFIED [A]. C3: VERIFIED [A]; flag "climbing" → caption says "elevation gain". C4: VERIFIED [B]. C5: VERIFIED [B][D].
- S8/C6 photo labels: 1928 photo VERIFIED on its NPGallery record (Create Date 1928, "Public domain"). The 1939, 1934 and 2023 records could not be reached by the checker (NPGallery blocked for it); they rest on the library records in `library/CREDITS.md` (each checked on its source page when it was added, Nov 23–25). The checker found a separate NPGallery record (RL_12678, "CCC workes replacing the Half Dome cables.", May 31, 1934, Ralph H. Anderson) that supports the 1934 label.
- S9 terrain credit: acceptable. S10 end card: Trailbrief's own claim; checker noted the lottery itself costs money → caption says the lottery has its own fees.
- No page read by the checker contained text addressed to an AI.
