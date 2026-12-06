# Fact sheet: "Mount Whitney in one day? This plan has you hiking at 3 a.m." (inside a Trip Pass)

- **Video:** `2026-12-06-inside-a-trip-pass.mp4` (v2, 35.7 s, 1080x1920, AI voice "Puck" via Speko, original lofi house music made in code). Calendar slot Sun Dec 6, 2026 `inside-a-trip-pass` (the week's website video). The calendar's `"style": "text"` was ignored per STYLE.md (voice + music is the default).
- **Planned post:** Sun Dec 6, 2026, 9:00 AM ET. Instagram Reels, TikTok, YouTube Shorts (Facebook Reel by hand)
- **Facts checked:** Dec 6, 2026 (permit dates re-checked on the official Inyo National Forest page the same morning)
- **AI label:** yes on all three platforms (realistic AI voice)
- **Visuals:** the real pages of the free sample Trip Pass PDF (trailbrief.app/sample/Trailbrief-Trip-Pass-Sample.pdf, rendered at 150 dpi; the page images match the PDF on `main` pixel for pixel). Only a spotlit part of each page is sharp; the rest is blurred, so the only readable text on screen is listed below. No photos, no AI images.
- **How Trailbrief's own facts were read:** the live site couldn't be fetched from the workspace (the shell's proxy blocks trailbrief.app and WebFetch needs a link from a search, which the site has none of yet), so they were read from the site's source on `main` (commit 60035ef), which Netlify deploys. The checker confirmed `main` = `origin/main` with no uncommitted changes.

## Every claim, with its source

| # | Said or shown in the video | Source |
|---|---|---|
| 1 | "Mount Whitney in one day? This plan has you hiking at 3 a.m." | Sample PDF p5 summit-day table: "3:00 a.m. · Whitney Portal · Start"; p9: "Summit day: Start about 3:00 a.m." |
| 2 | "It's our sample plan" | Sample PDF header "SAMPLE PLAN"; trailbrief-site `src/pages/sample-plan.astro`: "This is an example Trip Pass for a made-up hiker." |
| 3 | "You need a permit, even for a day hike" | NPS Sequoia & Kings Canyon, Seeing and Climbing Mt. Whitney: "All hikers entering the Mt. Whitney zone, including day-hikers, are required to obtain a permit." https://www.nps.gov/seki/planyourvisit/whitney.htm. Forest Service leaflet "Hiking the Mt. Whitney Trail": "Wilderness permits are required year-round for all day trips in the Mount Whitney Zone." |
| 4 | "Summer permits start with a lottery" | Inyo National Forest, Mount Whitney (fetched Dec 6; page last updated Dec 16, 2025): "February 1 - March 1: Apply for Mt. Whitney lottery"; "Two Types of Permits are in the Lottery: Day Use & Overnight"; "May 1 - November 1: Quota season". https://www.fs.usda.gov/r05/inyo/wilderness/mount-whitney. Recreation.gov: "Mt Whitney permits are reserved online through the lottery." https://www.recreation.gov/permits/445860 |
| 5 | "The plan ranks 10 dates, mostly weekdays" | Sample PDF p3 "Dates to enter, in this order": 10 dates, 8 of them Mon–Fri (Sat Jul 17 first choice; Fri Jul 16 and Sun Jul 18 last) |
| 6 | "Don't win? There's a backup plan" | Sample PDF p3, section "If you don't win" |
| 7 | "16 weeks of training, every week spelled out" | Sample PDF p6 "16 weeks to a 22-mile summit day"; p7 "Every week, spelled out" (weeks 1–16 listed) |
| 8 | "A gear list built from what you already own" | Sample PDF p8: "Built from what you already own." |
| 9 | "The big day, hour by hour" | Sample PDF p5 heading "Your summit day, hour by hour" (six timed checkpoints) |
| 10 | ~~Head fake: "So you keep going until you reach the top? No. If you're not at Trail Camp by 8:30, Trail Camp is your top for the day."~~ **Cut in v2 (Bryce, Dec 6).** Was verified against sample PDF p5 "Your turnaround rule". |
| 11 | "Why 3 a.m.? So you can head down by noon if storms are forecast." | Sample PDF p5: "Fast enough to be off the summit by noon"; summit row: "If storms are forecast, be heading down by noon." Forest Service leaflet "Hiking the Mt. Whitney Trail" (2013): "If you are day hiking to the summit, start up the trail well before dawn" and "If thunderstorms are forecast, plan to leave the summit by noon." https://fs.usda.gov/media/122795 |
| 12 | "Get the lottery reminder free: trailbrief.app" | trailbrief-site `src/pages/index.astro`: "Free for everyone. The big lottery and reservation windows in one place, with a reminder before each one opens."; "Free. A few emails a year, timed to the permit windows." (see the note on Kit below) |
| 13 | Chip on every page view: "Free sample plan · trailbrief.app/sample-plan" | `src/pages/sample-plan.astro` exists, no paywall or email gate, links the full PDF |
| 14 | End card: "Independent planning service. You apply yourself. Not affiliated with Recreation.gov, the U.S. Forest Service or the National Park Service." | `src/pages/terms.astro` §2: not affiliated with Recreation.gov, NPS, USFS…; "We do not sell permits, apply for permits on your behalf…" |

## Readable page text (inside the spotlights)
| Page | Readable text | Check |
|---|---|---|
| 1 | "Mt. Whitney day hike"; "First choice Sat, Jul 17, 2027, plus 9 backup dates · Whitney Portal trailhead" (the sample trip, not a permit date); stats 22 mi round trip, 6,200+ ft gain, trailhead 8,300 ft, summit 14,505 ft | 22 mi: FS leaflet "22 mile round trip" (NPS gives 10.7 mi one way); 6,200+: Inyo "gains over 6,200 feet"; 8,300: Inyo "Whitney Portal, 8,300 feet"; 14,505: NPS "14,505 feet (4,421 meters) (NAVD88)" |
| 2 | "1 · PERMIT PLAN", "Mt. Whitney lottery" | Inyo page (lottery exists) |
| 3 | The 10 ranked sample dates; heading "If you don't win" | Sample PDF; weekdays correct for 2027 |
| 5 | Table rows (3:00 a.m. Whitney Portal Mile 0 · 8,300 ft; Outpost Camp Mile 3.8 · 10,300 ft; Trail Camp Mile 6 · 12,000 ft; Summit Mile 11 · 14,505 ft; etc.); the summit row's "If storms are forecast, be heading down by noon" (v2: the turnaround box is no longer shown) | FS leaflet: Outpost Camp 3.8 mi / 10,300 ft, Trail Camp 6 mi / 12,000 ft; Mile 11 = FS rounded figure ("11 miles"; NPS 10.7) |
| 7 | Week-by-week table (pans past; small) | Sample PDF |
| 8 | "Gear for a July summit day"; "Built from what you already own. You're 9 of 14 items ready…" | Sample PDF |

Permit dates that appear anywhere on the pages (Feb 1 – Mar 1 lottery, results Mar 15, pay $15 per person by Apr 21 before 9 p.m. Pacific, remaining dates Apr 22 at 7:00 a.m. Pacific) match the Inyo page as fetched Dec 6. The year "2027" next to them is not on any official page (they publish the recurring dates only), so those spots stay blurred.

## Wording choices (on purpose)
- Every claim about the plan says "this plan" / "the plan", not general advice.
- "Summer permits start with a lottery" (not "are all by lottery": leftover dates open Apr 22, first come, first served).
- "Mostly weekdays" (8 of 10), not "weekdays first" (the first choice is a Saturday).
- v1's turnaround line named Trail Camp twice instead of "that's as high as you go" (take 1 could be heard as "No, not at Trail Camp by 8:30"). v2 cuts that line and its setup (Bryce, Dec 6); the voice is the same take with raw 28.5–36.4 s removed, so no wording changed in what's left.
- The page-2 intro sentence and the page-3 backup bullets are blurred: the check found them not fully supported (see below).
- CTA = free lottery reminder (Bryce's Dec 1 list-first rule); $29, delivery and refund only in the caption, worded to match the Terms.

## Independent check (separate agent, Dec 6, 2026; it never saw this file)
**Pass 1:** narration 1–12, all headlines, the chip and the end card VERIFIED. Readable page text: page 1 stats VERIFIED (22 mi and 8,300 ft are the Forest Service's figures; NPS gives 10.7 mi and 8,360 ft). NOT VERIFIED and therefore blurred in the final cut: page 2 intro sentence ("Summer day hikes on the Mt. Whitney Trail need a permit…" is narrower than the official year-round rule; "odds are better…" is our own reasoning), page 3 "Cancellations" bullet (no official page says cancelled permits are re-released) and "Go overnight instead" (true but misleading: overnight is in the same lottery with a smaller quota), the year 2027 (no official page names it). Caption: two wording tweaks to match sources exactly ("plan to leave the summit by noon"; "we aim to email it within 3 business days"), applied.
**Pass 2 (after the fixes):** page 2 and page 3 spotlights (headings only), both caption lines, and everything else still readable: VERIFIED, nothing wrong.
**v2 (Dec 6, after Bryce's feedback):** only cuts (claim 10, its headlines, the turnaround box, and "with a turnaround rule" in the Instagram and Facebook captions). No new or reworded claims, so no new check was needed; everything left is from the two passes above.

## Follow-ups for the site (not changed by this run; the site is off limits to it)
- `src/pages/sample-plan.astro`: "Dates match the 2027 Mt. Whitney lottery as published by Inyo National Forest" — Inyo hasn't published 2027 dates. Suggested: "Dates follow Inyo National Forest's yearly schedule (expected for 2027); always confirm on the official page."
- Sample PDF p2 intro, p3 "Cancellations" and "Go overnight instead", and the missing Recreation.gov $6 reservation fee next to the $15 per person: reword when the sample is next rebuilt.
- Sample PDF p3 says "We'll remind you the day before" the Apr 22 leftover dates; its reminder table (p9) has that reminder on Mon Apr 19.
- **Free reminder promise:** the project notes say Kit's automations stopped when the trial ended, so the Whitney lottery reminder only reaches people if the mid-January email is sent by hand.
