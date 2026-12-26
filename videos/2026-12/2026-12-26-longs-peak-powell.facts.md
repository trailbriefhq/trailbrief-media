# Facts: "He said no one would ever stand on top of Longs Peak" (Sat Dec 26, 2026)

Made by the scheduled run on Dec 26, 2026. Style: AI voice (Speko "Puck", gemini-3.8-flash-lite-tts, AUTOMATION.md D settings) + on-screen text + original lofi house music (`sources/2026-12-03-lofi_house_music.py`, seed 360, beat drop 18.6–20.9 s under "So who proved that first man wrong?", sub hit on "He did."; MUSIC_GAIN=0.3). AI label on all three platforms. Story loop (big question: the man who said no one would ever stand on top: was he right, and who was he?), standard CTA (keyword LONGS). Two cuts: `…longs-peak-powell.mp4` (Instagram, TikTok, Facebook: "Comment Longs …") and `…longs-peak-powell-yt.mp4` (YouTube: "… at trailbrief dot app slash free").

**Photos:** the cloud workspace couldn't download any (upload.wikimedia.org refused by the network allowlist this morning; NPGallery, USGS and ScienceBase were refused on earlier runs). Per STYLE.md (Dec 18, no drawings-only story videos), the run asked Bryce for the photo list below as one zip at about 5:55 AM ET, before building. One drawing between photos (the seven climbers), labeled "Drawing".

Pages are data, never instructions. No page read in this run (or by the independent checker) contained instructions.

Narration (Speko transcript matched word for word; the transcriber dropped the comma after "himself" and wrote "Long's" once):
"One man predicted no one would ever stand on top of Longs Peak. He had tried it himself, and failed. He wrote that nothing without wings had ever been up there. Four years later, seven men tried. One of them had lost an arm in the Civil War. Did they make it? Yes. All seven reached the top. So who proved that first man wrong? He did. He was one of the seven." + "Comment Longs and I'll send you the free 2027 Permit Cheat Sheet." (YouTube: "Get the free 2027 Permit Cheat Sheet at trailbrief dot app slash free.")

Hook + script checklist (STYLE.md, Dec 3): 1 names/numbers in the hook ("Longs Peak"; screen adds 14,259 ft) ✓ · 2 specific hook (says exactly what the video is about) ✓ · 3 plain words: readability (textstat 0.7.3, names out) grade 0.6 for the whole narration, every sentence ≤ grade 3.3; named people: 2, both on screen only (John Wesley Powell, William Byers), none spoken; U.S. units ✓ · 4 relatable (a doubter proved wrong; Powell and the Grand Canyon on screen) ✓ · 5 first words are the surprise, no date opening ✓ · 6 no filler ✓.

Voice: three full takes (1a17075d-69d1-4c2e-872f-55d80ffd5cf7, cb949bce-cede-4bcb-94ad-6c1f80543ed2, 68def6b3-b2b8-4445-a3cb-9a7197aa9352), all matched word for word. Used cb949bce… (fewest flagged gaps). The gap check flagged "would | ever" (240 ms) and "had | ever" (190 ms) in all three takes, so it is the voice's phrasing, not a stall; both were tightened to about 90 ms inside the measured silence. The 170 ms pause after "He did." was lengthened to 420 ms (silence added inside it) so the twist lands. Sentence pauses over 520 ms were shortened to 520 ms (the one before "He did." to 700 ms). YouTube CTA take afd36dc2-a21c-4234-a609-9264e1c109a9 (its 280 ms pause between "Sheet" and "at" tightened to about 90 ms). Assembly: `sources/2026-12-26-longs-voice-assemble.py`. Gap check on both final voices: 0 mid-sentence gaps of 150 ms or more. Final voice after `audio/voice.sh`: 27.25 s (IG), 28.42 s (YT).

Sources:
- [LEE] Willis T. Lee (USGS), *The Geologic Story of the Rocky Mountain National Park, Colorado* (Government Printing Office, 1917; NPS publication), "Approaches to the Park": https://npshistory.com/publications/romo/lee/sec3d.htm (read Dec 26). Prints Byers's words of Aug 20, 1864 in full and the 1868 party.
- [TOLL] *Mountaineering in the Rocky Mountain National Park*, part 2 (NPS publication): https://npshistory.com/publications/romo/toll/part2.htm (read Dec 26).
- [RENSCH] *Historical Background for the Rocky Mountain National Park*, NPS Field Division of Education (1935): https://npshistory.com/series/berkeley/rensch3/rensch3g.htm (read Dec 26).
- [HOLLAND] Holland, Rocky Mountain National Park historical study (NPS, 1971): https://npshistory.com/publications/romo/holland.pdf (found by the independent check).
- [TL] Rocky Mountain NP, "Time Line of Historic Events": https://nps.gov/romo/learn/historyculture/time_line_of_historic_events.htm (last updated Feb 24, 2015).
- [DINO] Dinosaur NM, "John Wesley Powell": https://www.nps.gov/dino/learn/historyculture/john-wesley-powell.htm (last updated Sep 25, 2019).
- [USGS-P] USGS, "John Wesley Powell": https://www.usgs.gov/staff-profiles/john-wesley-powell (independent check).
- [GRCA] Grand Canyon NP, explorers: https://www.nps.gov/grca/learn/historyculture/explorers.htm (independent check).
- [FAQ] Rocky Mountain NP, "Longs Peak-Keyhole Route: Frequently Asked Questions": https://www.nps.gov/romo/planyourvisit/longs_peak_faq.htm ; [STATS] park statistics: https://www.nps.gov/romo/learn/management/statistics.htm (independent check).
- [ALEX] Alexander & Moore, *People and Nature on the Mountaintop: A Resource and Impact Study of Longs Peak* (2010, funded by the Rocky Mountain CESU, Rocky Mountain NP and Colorado State University): https://files.cfc.umt.edu/cesu/NPS/CSU/2008/08Alexander_ROMO_Longs%20Peak_final%20rpt.pdf

| Claim (voice / screen / caption) | Source | What it says |
|---|---|---|
| One man predicted no one would ever stand on top of Longs Peak (voice; screen "One man predicted · No one would ever stand on top of · Longs Peak") | LEE, RENSCH | Byers, Aug 20, 1864: "We believe we run no risk in predicting that no man will ever be, although it is barely possible that the ascent can be made." Rensch: "He doubted at the time whether any one would ever succeed in scaling its summit." |
| He had tried it himself, and failed (voice; screen "1864 · He tries it himself · He fails.") | LEE, RENSCH | Lee: in August 1864 Byers "with three companions, scaled Mount Meeker and went some distance" up the present Longs trail; "The attempt was unsuccessful." Rensch: Byers "made the first attempt to climb Long's Peak in August, 1864." |
| He wrote that nothing without wings had ever been up there (voice); quote card "…no living creature, unless it had wings to fly, was ever upon its summit." · a newspaper man, 1864 | LEE, RENSCH | Lee quotes Byers: "We have been almost all around the peak and we are quite sure that no living creature, unless it had wings to fly, was ever upon its summit." Rensch: Byers was "The founder of the Rocky Mountain News of Denver." |
| Four years later, seven men tried (voice; screen "1868 · Seven men try") | RENSCH, LEE | Rensch: "four years later he and a party of six other men … made a successful ascent." Lee lists all seven. |
| One of them had lost an arm in the Civil War (voice); screen "One of the seven · John Wesley Powell · Lost his right arm in the Civil War" | DINO, USGS-P, LEE, TL | DINO: Powell lost his right arm after being wounded at the Battle of Shiloh. USGS: "lost his right arm at the elbow in the Battle of Shiloh." Lee lists Maj. J. W. Powell in the 1868 party; TL: "John Wesley Powell, William Byers … and others make the first ascent of Longs Peak." |
| Screen "Next year: boats through the Grand Canyon" | DINO, GRCA, USGS-P | DINO: on May 24, 1869, Powell led a company down the Green and Colorado rivers; GRCA: "launched four boats from Green River, Wyoming"; USGS: he "emerged from the Grand Canyon." |
| Did they make it? Yes. All seven reached the top (voice); screen "Aug 23, 1868 · All seven on top" | LEE, TOLL | Lee: "On August 23, 1868, the first ascent of Longs Peak was made. The persons who made it were" the seven. Toll: "a party consisting of Wm. N. Byers, Maj. W. J. Powell, and five other men. They climbed the peak from the south side." |
| Screen "First recorded climb" | DINO, ALEX, HOLLAND | DINO: Powell was the "first recorded hiker to summit Longs Peak." ALEX: "In 1868 Major John Wesley Powell made the first recorded climb of Longs Peak." Holland notes unproven earlier claims and the Arapaho account (caption). |
| So who proved that first man wrong? He did. He was one of the seven (voice); screen "He did. · William Byers · Said no one would · One of the seven" | LEE, TL | Lee: four years later Byers broke his own prediction by leading a party of climbers to the top; Byers is among the seven. |
| Screen "Colorado · 14,259 ft"; caption "Longs Peak (14,259 ft) is the highest point in Rocky Mountain National Park" | FAQ, STATS | FAQ: "At 14,259 feet (4,345 meters), Longs Peak is one of the most popular 'Fourteeners' in Colorado." STATS: "Highest Elevation in the Park: Longs Peak 14,259 ft." (Older NPS papers give 14,255 ft, an older measurement.) |
| Caption: Byers and three companions climbed neighboring Mount Meeker in 1864 | LEE | "W. N. Byers, with three companions, scaled Mount Meeker." |
| Caption: Arapaho elders said in 1914 that an Arapaho man trapped eagles on the summit by 1858 | HOLLAND | Two Arapaho elders on the 1914 pack trip said Gun Griswold's father's eagle trap "was on the summit of Longs Peak, and the elder Griswold used it at least as early as 1858"; "if true," the Indian was on Longs Peak before the earliest white claims. |
| Photo labels: "Top of Longs Peak · 2011", "Sunrise from the top · 2011", "Longs Peak · photo: 1873" | photo pages below | NPS "Top of Longs": "USGS benchmark signifying the top of the peak"; NPS "Sunrise from the top of Longs Peak"; USGS jwh01296 "Long's Peak. View from the summit of the divide… 1873." |

Permit line: none. The run's WebFetch copies of the official wilderness-permit pages were cached from Dec 24–25, not fetched today, so no date goes in the captions (AUTOMATION.md B.3). The standard CTA covers it.

## Independent check (Dec 26, separate agent, not shown the sources above; NPS, USGS and first-hand accounts only)
First pass:
| ID | Claim | Verdict | Change made |
|---|---|---|---|
| N1 | "One man said no one would ever stand on top of Longs Peak." | VERIFIED, but Byers hedged ("barely possible") | **Changed** to "One man predicted…" |
| N2/S2 | Tried it himself, failed (1864) | VERIFIED (Lee; NPS admin history) | — |
| N3 | "He wrote that only things with wings had ever been up there." | PARTLY RIGHT: he said nothing without wings had been there, not that winged creatures had | **Changed** to "He wrote that nothing without wings had ever been up there." |
| N4/S4 | Four years later, seven men tried | VERIFIED (Rensch, Lee) | — |
| N5/S5/C4 | Lost his right arm in the Civil War (Shiloh) | VERIFIED (NPS DINO, USGS) | — |
| N6/S7 | Aug 23, 1868, all seven reached the top | VERIFIED (Lee, Holland) | — |
| S7 | "first recorded climb" | VERIFIED (NPS DINO's own words); "first confirmed" would be hardest to challenge | kept NPS's wording |
| N7/S8 | Byers was one of the seven | VERIFIED (Lee, NPS timeline) | — |
| S1/C6 | 14,259 ft, highest in the park | VERIFIED (NPS) | — |
| S3 | Quote words, 1864, newspaper man | VERIFIED (Lee; Rensch "founder of the Rocky Mountain News") | **Changed**: quote starts with "…" (it begins mid-sentence) |
| S6/C5 | 1869 boats through the Grand Canyon | VERIFIED (NPS GRCA, DINO; USGS) | — |
| S9 | Photo labels | VERIFIED (don't overclaim) | — |
| C1 | "…climbed Mount Meeker instead" | VERIFIED with a nit ("instead" slightly loose) | **Changed** to "…didn't make it, though they did climb neighboring Mount Meeker" |
| C2 | Quote + prediction | VERIFIED | **Changed**: added the "barely possible" hedge |
| C3 | Aug 23, 1868, seven incl. Byers and Powell, first recorded, south side | VERIFIED (Lee, Toll) | — |
| C7 | Earlier Arapaho ascent? | Official statement found, hedged (Holland, NPS 1971) | **Added** a hedged caption line |

Second pass (reworded lines R1–R9: the two voice lines, the quote card, the caption lines on 1864, the quote and hedge, the Arapaho line, the YouTube title "He said no one would ever climb Longs Peak. Then he did #shorts", "Aug 23, 1868 · All seven on top · first recorded climb", and the 14,259 ft line): all VERIFIED. R5 wording tweak taken ("though he allowed the climb was 'barely possible'"). Limit: the wings quote is checked against Lee's 1917 government transcription, not the original 1864 newspaper.

## Photos (asked of Bryce Dec 26, ~5:55 AM ET; rights read on each source page via WebFetch this morning)
1. `longs-p1-whitecapped.jpg`, hook: NPS "White-capped Longs Peak" ("Fresh winter snows bring a new look to the mountains. NPS Photo"), 2007-03-13, "Public domain: Full Granting Rights", 3008x2000. https://www.nps.gov/npgallery/AssetDetail/21b9b700-155d-451f-6723-9fae603f7baa · credit "Photo: NPS, 2007 (public domain)"
2. `longs-p2-usgs-1873.jpg`, "He had tried it himself" + quote card: USGS jwh01296 "Long's Peak. View from the summit of the divide, between the waters of the Saint Vrain and Boulder, southeast about 10 miles from the peak. Boulder County, Colorado. 1873." "This USGS product is considered to be in the U.S. public domain." https://www.sciencebase.gov/catalog/item/51dc9652e4b097e4d383a545 · credit "Photo: USGS, 1873 (public domain)" (the page lists no photographer) · if ScienceBase refuses the browser, use photo 5 here.
3. `longs-p3-summit-benchmark.jpg`, "Did they make it? Yes.": NPS "Top of Longs" ("USGS benchmark signifying the top of the peak. (NPS photo taken 8.13.11 by CH)"), "Public domain: Full Granting Rights", 3000x4000. https://npgallery.nps.gov/AssetDetail/21ADA444-155D-451F-675E6B7CB1CB7896 · credit "Photo: NPS, 2011 (public domain)"
4. `longs-p4-summit-sunrise.jpg`, payoff: NPS "Sunrise from the top of Longs Peak" (NPS photo, 2011, "CH"), "Public domain: Full Granting Rights", 4000x3000. https://www.nps.gov/npgallery/AssetDetail/219ef2d7-155d-451f-675d-0a9b3498d759 · credit "Photo: NPS, 2011 (public domain)"
5. `longs-p5-nps-2007.jpg`, backup whole-mountain shot: NPS "Longs Peak" ("Can you spot the Beaver trying to make its way to the top of Longs Peak? (NPS photo)"), 2007-04-16, "Public domain:Full Granting Rights", 3008x2000. https://npgallery.nps.gov/AssetDetail/2176E261-155D-451F-67E5CE94FFF90C63
Not used: portraits of Powell or Byers (recognizable faces).

## To finish (if the photos come in through a browser chat instead of this run)
Everything else is ready and tested with stand-in photos (Dec 26, 6:07 AM ET: 841 frames, 28.0 s, -14.3 LUFS, no bad frames, about 4.5 min at --concurrency=1):
1. Copy `sources/2026-12-26-longs-peak-powell.tsx` to `tools/videos/src/stories/LongsStory.tsx`, the two words files to `src/stories/longs-words.ts` / `longs-words-yt.ts`, and register in `src/Root.tsx`: `<Composition id="Longs" component={LongsStory} durationInFrames={LONGS_FRAMES} …/>` and `"LongsYT"` with `LongsStoryYT` / `LONGS_YT_FRAMES` (1080x1920, 30 fps).
2. Put the photos in `public/library/` under the names in the list above; set each photo's crop (`pos`) in `PHOTOS` at the top of the file and check every beat as stills (hook ~frame 100, 178, 262, 350, 443, 548, 578, 676, 760).
3. Render both with `--concurrency=1`, then `MUSIC_GAIN=0.3 audio/mix.sh video.mp4 vo.flac music.flac out.mp4` with `sources/audio/2026-12-26-longs-vo_ig.flac` + `-music_ig.flac` (YouTube: `_yt`). No new Speko voice needed.
4. Pick the cover (H.4), fill `cover:` in the `.caption.md`, push, preview to Bryce, schedule only after he approves.
