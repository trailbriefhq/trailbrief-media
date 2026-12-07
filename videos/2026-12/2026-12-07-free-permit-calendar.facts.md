# Fact sheet: "Mount Whitney, Half Dome, the Wave. All three use a permit lottery." (the free permit calendar)

- **Video:** `2026-12-07-free-permit-calendar.mp4` (27.5 s, 1080x1920, AI voice "Puck" via Speko, original lofi house music made in code). Calendar slot Mon Dec 7, 2026 `free-permit-calendar` (the week's website video). The calendar's `"style": "text"` was ignored per STYLE.md (voice + music is the default).
- **Planned post:** Mon Dec 7, 2026, 9:00 AM ET. Instagram Reels, TikTok, YouTube Shorts (Facebook Reel by hand)
- **Facts checked:** Dec 7, 2026
- **AI label:** yes on all three platforms (realistic AI voice)
- **No permit dates anywhere (on purpose).** The official pages could not be read fresh today: WebFetch served stored copies from Dec 5–6 for every agency page (Inyo NF, NPS Half Dome, BLM Wave FAQ, Recreation.gov), and the rule is "a date goes in the video only if the page shows it today". So the narration, on-screen text and captions give no dates, the year rings have no month names, and the site screenshots are blurred except the spotlit parts. The calendar itself is the place for dates ("free calendar at trailbrief.app").
- **Visuals:** three library photos (below), code-drawn year rings and browser-tab chips, and two screenshots of trailbrief.app: the homepage's "The permit calendar" section (1100 px wide at 1.5x) and the signup section (phone width, 430 px at 2.5x). The live site couldn't be fetched from the workspace (WebFetch's permission request timed out; the shell's proxy blocks it), so the screenshots were made by building the site's `main` branch (commit 60035ef, which Netlify deploys; the independent checker confirmed main = origin/main, no uncommitted changes) and opening it in Playwright on Dec 7, with the site's own fonts (Barlow Condensed, Figtree) loaded from local files because the workspace can't reach Google Fonts. Status chips are computed in the browser from today's date. No AI images.

## Every claim, with its source

| # | Said or shown | Source |
|---|---|---|
| 1 | "Mount Whitney, Half Dome, the Wave. All three use a permit lottery." + "LOTTERY" stamp on each photo | **Whitney:** Recreation.gov, Mt. Whitney: "Mt Whitney permits are reserved online through the lottery." https://www.recreation.gov/permits/445860 (stored copy, Dec 6). Inyo NF: "Two Types of Permits are in the Lottery: Day Use & Overnight" https://www.fs.usda.gov/r05/inyo/wilderness/mount-whitney (stored copy Dec 6; page last updated Dec 16, 2025). **Half Dome:** NPS: "For day hikers, permits are available by lottery in March, with a limited number available two days in advance." https://www.nps.gov/yose/planyourvisit/halfdome.htm (stored copy Dec 5; page last updated Nov 12, 2026); "During the preseason lottery, 225 permits are available for each day" / "Additional permits are available each day by lottery during the hiking season." https://www.nps.gov/yose/planyourvisit/hdpermits.htm (stored copy Dec 6). **The Wave:** BLM FAQ: "we use an Advanced and Daily Lottery system"; "You must apply four months in advance." https://www.blm.gov/arizona/public-room/fact-sheet/coyote-buttes-north-advanced-lottery-wave-faqs (stored copy Dec 6). Checker added: a permit is required for each (Inyo "A wilderness permit is required year-round"; NPS "required ... when the cables are up"; Recreation.gov "A permit is required to visit the Coyote Buttes North permit area"). |
| 2 | "Would you know when to apply?" | Question, no claim |
| 3 | "Miss Mount Whitney's lottery, and you're stuck with leftovers." + ring: a short window closes, "Miss it?" → "Leftovers" | Recreation.gov: "After the lottery any unclaimed dates will open for reservations on April 22nd." Inyo NF: "Web reservations open for remaining dates ... Reservations are first come first serve and will stay open for the rest of the season." (No date said in the video.) |
| 4 | "Half Dome? Its big lottery is once a year." + ring: one dot, "1 big lottery a year" | NPS hdpermits: preseason lottery application period "March 1 through March 31", 225 permits a day; the daily lottery has an unstated, smaller number ("based on estimated under-use and cancellations"). Checker: Recreation.gov calls the daily lottery "a smaller number of day hike permits", which supports "big". |
| 5 | "The Wave? A new lottery every single month." + ring: 12 dots, "Every month" | BLM FAQ: "You have an entire month to apply"; the lottery table lists a draw on the 1st of every month ("Lottery runs at 9 am Mountain time"). Checker: Recreation.gov: enter "any time during a calendar month for a permit during the fourth month ahead", lottery "run on the first of the next month". |
| 6 | "So you check every website, every week? No." + chips fs.usda.gov, nps.gov, blm.gov, recreation.gov | Rhetorical. The four sites are where these three permits are published and applied for: Inyo NF (fs.usda.gov), Yosemite (nps.gov), BLM (blm.gov), all three apply on recreation.gov (pages above). |
| 7 | "We put 21 permits on one free calendar." + "We put / 21 permits / on one free calendar" + screenshot spotlights "SHOW ALL 21 PERMITS" and "The permit calendar / Free for everyone. The big lottery and reservation windows in one place, with a reminder before each one opens." | trailbrief-site `src/data/permits.json`: 21 permits (21 unique ids); `src/pages/index.astro`: button `Show all {data.permits.length} permits`, heading and line word for word |
| 8 | "And we email you before the big ones open." + "We email you / before the big ones open" + signup screenshot (email field, "GET THE FREE CALENDAR", "How did you find us? (optional)", "Free. A few emails a year, timed to the permit windows. Unsubscribe anytime. Privacy policy.") | `index.astro`: "with a reminder before each one opens"; pricing card "Email reminders before windows open"; signup "Free. A few emails a year, timed to the permit windows. Unsubscribe anytime." The video's wording ("the big ones") is narrower than the site's. See the note on Kit below. |
| 9 | "Get the lottery reminder free: trailbrief dot app" / end card "Get the lottery reminder free", "trailbrief.app" | `index.astro`: "Free permit reminders"; signup is free |
| 10 | End card: "Independent planning service. You apply yourself. Not affiliated with Recreation.gov, the U.S. Forest Service, the National Park Service or the Bureau of Land Management." | `src/pages/terms.astro` §2: not affiliated with Recreation.gov, NPS, USFS, BLM…; "We do not sell permits, apply for permits on your behalf…" |
| 11 | Chip on the screenshots "trailbrief.app · free permit calendar" | `index.astro` (calendar is free, on the homepage) |

## Photos (library, `trailbrief-media/library/CREDITS.md`)
| Card | File | On-screen credit | Record |
|---|---|---|---|
| MOUNT WHITNEY | `photos/trailbrief/whitney-east-crest.jpg` | Photo: Bryce Bunting, 2023 · Trailbrief | Bryce's own: "The Mt. Whitney crest from the east (Owens Valley side)", Aug 5, 2023 (three power lines removed from the sky, cosmetic) |
| HALF DOME | `photos/half-dome-sunset-2023.jpg` | Photo: NPS, 2023 | "Fall Half Dome during Sunset", NPS, 2023, public domain; https://npgallery.nps.gov/AssetDetail/18ba0e2e-3ae3-47a2-ab20-3e88e55cea40. The library row says "see source page for the photographer"; the page couldn't be opened in this run, so the credit gives NPS without a name (not wrong, possibly incomplete) |
| THE WAVE | `photos/the-wave-pool-blm-2012.jpg` | Photo: Bob Wick / BLM, 2012 | "Coyote Buttes North - The Wave with a pool", Bob Wick, BLM, 2012, U.S. government work |

## Wording choices (on purpose)
- No dates, no numbers from agency pages (only "once a year" / "every month" and the site's own 21).
- "Stuck with leftovers" after *missing* the lottery (not "everyone gets leftovers").
- "Its big lottery is once a year" for Half Dome (it also has a smaller daily lottery).
- "Before the big ones open", narrower than the site's "before each one opens".
- Hook + script checklist (STYLE.md, Dec 3): names in the hook (Mount Whitney, Half Dome, the Wave), specific, readability grade 2.5 (textstat 0.7.3 Flesch-Kincaid, every sentence ≤ 4.5), relatable (missing a deadline), first words are the names, no filler. No named people.
- Story loop: big question "Would you know when to apply?" → stakes (leftovers) → small questions answered fast (Half Dome? the Wave?) → head fake ("every website, every week? No.") → re-hook (21 permits, one free calendar) → payoff (we email you before the big ones open).

## Independent check (separate agent, Dec 7, 2026; it never saw this file or the author's sources)
Report summary, pasted: narration 1–9, on-screen text 10–19 and captions 20–22: **VERIFIED**, no false claim. Sources it used: Recreation.gov permits/445860, permits/234652, permits/274309 and poi/274309; Inyo NF Mount Whitney page; NPS hdpermits; BLM Wave FAQ (most were stored copies from Dec 6, which it noted); the site source on main (commit 60035ef = origin/main); CREDITS.md. Details:
- 1: VERIFIED for all three (permit required; Whitney lottery covers the May 1 – Nov 1 quota season; Half Dome preseason + daily lottery; Wave advance + daily lottery).
- 3, 12: VERIFIED ("After the lottery any unclaimed dates will open for reservations").
- 4, 13: VERIFIED (preseason lottery once per season, 225/day; daily lottery "a smaller number").
- 5, 14: VERIFIED (apply any time during a calendar month; lottery run on the first of the next month, every month).
- 15: VERIFIED (fs.usda.gov / nps.gov / blm.gov info, recreation.gov applications).
- 7, 16: VERIFIED (21 entries, button text from the data length, heading/line word for word).
- 8: VERIFIED (the video is narrower than the site). 17: VERIFIED as text. 19: VERIFIED (Terms §2). 9, 18, 21, 22: VERIFIED.
- Half Dome card credit: NOT VERIFIED, "may be missing the photographer" (NPGallery page blocked for it too). Kept as "Photo: NPS, 2023" (not wrong; Bryce can add the name from the page).
- 20 (Instagram caption): VERIFIED, one wording fix: "after it you're left with the leftover dates" read as if everyone gets leftovers → changed to "miss it, and you're left with the leftover dates released after it" (the checker's suggested meaning).
- Recommended: an "AI voice" note in the YouTube description (it's there).

## Follow-ups for Bryce (not changed by this run; the site and Kit are off limits to it)
- **The live calendar's Wave row is out of date** (`src/data/permits.json` `the-wave`: "Mar 2027 hikes: apply in November", next_open Nov 1, next_close Nov 30, so its chip falls back to "Recurring"). Per Recreation.gov, December is the application month for April 2027 hikes. `zion-narrows-top-down` is also past its date (Dec 5). This video names the Wave and sends people to the calendar: worth fixing today. (Blurred in the video.)
- **Kit has no broadcasts yet (checked Dec 7: none drafted, scheduled or sent),** and the project notes say new signups may get no confirmation email (to-do 1b). The video promises "we email you before the big ones open". Plan per to-do 4: Grand Teton (Jan 11) first; the calendar also shows the Grand Canyon backcountry lottery opening Dec 16 (in 9 days).
- Site copy: "a reminder before each one opens" and "every window you care about" promise more than "A few emails a year", and the form can't pick permits. Suggested: "before the big windows open".
