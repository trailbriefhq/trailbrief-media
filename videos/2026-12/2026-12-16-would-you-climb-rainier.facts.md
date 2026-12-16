# Facts: "Would you climb this?" Mount Rainier (Wed Dec 16, 2026), v2: the photo remake

**v2 replaces the morning's diagram-only cut** (Bryce, Dec 16: "make this vid exactly like matterhorn vid", "Real photos are the point"). Made in a chat with the built-in browser on Bryce's Mac, in the Dec 4 Matterhorn / Dec 6 Mont Blanc format (AUTOMATION.md section M): real photos, AI voice (Speko "Puck", Gemini flash-lite TTS, same settings as section D), on-screen text, original lofi house music (`sources/2026-12-03-lofi_house_music.py`, seed 350, `MUSIC_GAIN=0.3`), 25.4 s, 1080x1920, -14.2 LUFS. AI voice, so the AI label goes on every platform. v1 (diagram only) is in git history; it was never posted.

Narration (Speko transcripts matched word for word): "Would you climb Mount Rainier? It's a volcano, 14,410 feet tall. No peak in the lower 48 has more glacier ice. The most popular route is called Disappointment Cleaver. Climbers rope up to cross the ice. On the way, you pass Camp Muir, over 10,000 feet up. In all, you climb over 9,000 feet. Then you still have to climb back down. Would you? Yes, or no?"

Voice edit: main take (synthesis 3df8b9be-…) plus three sentences re-recorded alone and spliced in at sentence pauses: "Then you still have to climb back down." (001371cb-…; the first take stalled 0.44 s after "Then", flagged by `voice-gap-check.py`), "The most popular route is called Disappointment Cleaver." (daa4687c-…; was "way up is called", reworded after the independent check) and "Climbers rope up to cross the ice." (ddfb5b1a-…; was "You rope up", reworded after the check). Pauses between sentences trimmed to 0.33–0.45 s. Gap check on the final raw voice: 0 mid-sentence gaps of 150 ms or more. Word timings: `sources/2026-12-16-rainier-v2-words.ts`.

Sources:
- [NPS-C] NPS Mount Rainier, Climbing: https://www.nps.gov/mora/planyourvisit/climbing.htm
- [NPS-H] NPS Mount Rainier home page: https://www.nps.gov/mora/
- [DC] NPS, Disappointment Cleaver–Ingraham Glacier route brief (2017): https://www.nps.gov/mora/planyourvisit/upload/Disappointment-Cleaver-Routebrief-2017_FINAL.pdf
- [MUIR] NPS, Historic Camp Muir Area: https://home.nps.gov/mora/learn/historyculture/historic-camp-muir-area.htm
- [NPS-23] NPS climbing guide 2023: https://home.nps.gov/mora/planyourvisit/upload/Climbing-2023_508.pdf
- [NPS-F] NPS Climbing Fee FAQs: https://www.nps.gov/mora/planyourvisit/climbing-fee-faqs.htm
- [NPS-W] NPS Wilderness Permits: https://www.nps.gov/mora/planyourvisit/wilderness-permit.htm
- [USGS] USGS FAQ, most glaciers in the conterminous U.S.: https://www.usgs.gov/faqs/which-mountain-conterminous-us-has-most-glaciers

| Claim (narration / on screen / caption) | Source | What the source says |
|---|---|---|
| A volcano, 14,410 ft tall (on screen "A volcano · 14,410 ft · tall") | [NPS-C], [NPS-H] | "this 14,410 foot active volcano". Narration says only "a volcano" (USGS FAQ says "dormant"; the caption credits "active" to NPS). |
| No peak in the lower 48 has more glacier ice (on screen "Of any peak in the lower 48 · Most glacier ice") | [USGS], [NPS-H] | USGS: its "glacier ice cover exceeds that of any other mountain in the conterminous United States"; NPS: "the most glaciated peak in the contiguous U.S.A." |
| The most popular route is called Disappointment Cleaver (on screen "Most popular route · Disappointment Cleaver") | [DC] p. 4 | "the most popular summit route on Mount Rainier"; "Seventy five percent of all summit attempts are made via 'The DC'" (2017 brief). |
| Photo line "Ingraham Glacier, on this route" | [DC] | The route climbs via the Cowlitz, Ingraham and Emmons glaciers; Ingraham Flats is on the route. The photo's own page: "Ingraham Glacier and Cathedral Rocks. Boot track visible." No point on the photo is called the route. |
| Climbers rope up to cross the ice (on screen "Rope teams · cross the ice") | [NPS-C], [NPS-23] | NPS-C: "Technical glacier-travel rope skills are also required to ascend and descend the mountain safely." NPS-23: "NPS recommends using a roped travel while on glaciers." Worded as what climbers do, not as an NPS rule. |
| On the way, you pass Camp Muir, over 10,000 feet up (on screen "High camp · 10,000+ ft · up", label "Camp Muir") | [DC] p. 17, [MUIR], [NPS-23], [NPS-C] | DC route "ascends directly out of Camp Muir"; [MUIR] "located just below the Cowlitz Cleaver at 10,188 feet along the most traveled and direct route"; [NPS-23] gives 10,080'. The two NPS figures differ, so only "over 10,000 ft". NPS-C: "normal climbing high camps (~10,000 feet)". |
| In all, you climb over 9,000 feet (on screen "To reach the top · 9,000+ ft · of climbing") | [NPS-C] | "Reaching the summit via any route requires a vertical elevation gain of more than 9,000 feet." (NPS-23: "at least 9,000 feet"; DC brief: "approximately 9,000 ft".) |
| Then you still have to climb back down | [NPS-C] | Rope skills are required "to ascend and descend". |
| Caption: about 75% of summit attempts use the DC route (2017 NPS route brief), which starts at Paradise and passes Camp Muir | [DC] | p. 4 (75%), p. 13 (start at Paradise, 5,420 ft), p. 17 (out of Camp Muir). |
| Caption: climbing permit on a glacier or above ~10,000 ft; $82 per person per climb in 2026 | [NPS-C], [NPS-F] | "You must have a permit to be on a glacier or above normal climbing high camps (~10,000 feet)." "The fee for 2026 is $82 per person per climb for all ages." |
| Caption: overnight climbs need a wilderness permit; early-access lottery on Recreation.gov; some permits first-come, first-served | [NPS-W], [NPS-F] | Lottery opens each February (no date in the video or captions); about a third of permits first-come, first-served at Wilderness Information Centers; overnights at Camp Muir or Schurman need a wilderness permit. |
| Caption: thousands reach the summit each year | [NPS-C], [NPS-23] | "Each year thousands of people successfully climb…" |
| End card "Free lottery reminders: trailbrief.app"; not-affiliated line | Trailbrief | Site calendar tracks the Mount Rainier early-access lottery. |

## Photos (Wikimedia Commons; license and caption read from the Commons API in the built-in browser, Dec 16; resized to 2400 px max, metadata stripped; one bundled zip)
| Use | File (Commons) | Credit on screen | License | What its page says |
|---|---|---|---|---|
| Hook + height | Mount_Rainier_and_lake_reflection.jpg | NPS, 2006 | Public domain | "Mount Rainier reflects in a small lake at the top of the Tatoosh Range." |
| Glacier ice | Mount_Rainier_from_Alta_Vista,_Paradise._(947e513e-…).jpg | NPS, 2004 (NPGallery) | Public domain | "Mount Rainier and the Nisqually Glacier from Alta Vista." |
| Popular route | Ingraham_Glacier_and_Cathedral_Rocks._Boot_track_visible._slide_(b07520af…).jpg | Loren Lane / NPS, year unknown (scanned slide; the 2017 date is the scan) | Public domain | "Ingraham Glacier and Cathedral Rocks. Boot track visible." |
| Rope up | Climbing_the_Emmons_Glacier_Route_(7421336112).jpg | NPS (Mount Rainier NP on Flickr), 2012 | CC BY 2.0 | "Climbers use the Emmons Glacier Route from Camp Schurman up this great glacier to the summit and back." Only 960 px: shown large over a blurred copy. Two climbers, rope visible, no readable faces. On screen "A rope team on the Emmons Glacier". |
| Camp Muir | Camp_Muir_perches_on_a_ridge_at_over_10,000_feet_on_the_slopes_of_Mount_Rainier._(454b59ac-…).jpeg | NPS, year unknown | Public domain | "Camp Muir perches on a ridge at over 10,000 feet on the slopes of Mount Rainier." Label "Camp Muir" points at the buildings on the ridge. |
| Over 9,000 ft | Emmons_Glacier_(101bf711…).jpg | Loren Lane / NPS, 1976 (slide dated 1/1976) | Public domain | "Looking up the glacier towards the summit. Three climbers visible in the Corridor. 1/1976." |
| Climb back down | Climbers_(14677437744).jpg | Emily Brouwer / NPS, 2014 | CC BY 2.0 | "Climbers make their way across the Nisqually Glacier on their way down from the mountain." Tiny figures, no faces. |
| The question | Rainier20200906.jpg | Caleb Riston, 2020 | CC0 | "glows blue and red on the evening of September 6th, 2020 … seen from the window of a Cessna 172." |

Downloaded but not used: Reflection Lake 2024 (Library of Congress, CC0), Climbers_(14493323407).jpg, Soaring Glaciers, Sunrise on the Emmons Glacier, Camp Muir (second NPS view).

**No route line (rule M5).** The NPS route brief is a 24-page PDF that the browser's viewer wouldn't page through in this session, so its route drawings couldn't be checked, and none of these photos shows the whole Disappointment Cleaver route. Nothing was traced.

## Independent check (separate agent, Dec 16, official sources only; it was given the claims, not these sources)
- N1/S1/C1 14,410 ft volcano VERIFIED [NPS-C]. N2/S2 VERIFIED [USGS] ("no peak" acceptable). N3/S3 VERIFIED [DC p.4]; "way up is called Disappointment Cleaver" flagged as loose (the Cleaver is a rock feature on the route) → re-recorded as "The most popular route is called Disappointment Cleaver." C2 75% VERIFIED (2017 brief: caption says so). N4/S4 "You rope up" NOT VERIFIED as a requirement (NPS requires rope skills, recommends roped travel) → re-recorded as "Climbers rope up to cross the ice."; on screen changed to "Rope teams · cross the ice" (the checker's wording). N5 VERIFIED [DC p.17]. S5 "10,188 ft" CONFLICT between NPS sources (10,188 vs 10,080) → on screen "10,000+ ft" only. N6/S6/C3 VERIFIED (NPS-C "more than 9,000 feet"). N7 VERIFIED. C4, C5, C6 VERIFIED. S7–S9 photo captions: the checker couldn't open the NPS media pages; the captions above were read from the Commons file pages (NPGallery/NPS captions copied there) in the built-in browser.
- No page contained text addressed to an AI.

## Hook + script checklist (STYLE.md, Dec 3)
1. Name in the hook: "Mount Rainier". 2. Specific. 3. Plain words: Flesch-Kincaid grade 0.3 for the narration with names removed (textstat 0.7.3), hardest sentence 2.1; no people named; U.S. units. 4. Relatable: a volcano, ice, a rope. 5. First words are the question. 6. No filler; 25.4 s (under 30 s, per the Dec 14 numbers).
