# Facts: "How Yosemite's weekly permit lottery works" carousel (Sat Dec 5, 2026, 5 PM ET)

Process only, no specific trip dates (they need a same-day recheck and go stale): the end slide points to the free calendar at trailbrief.app. Starts from the verified Dec 3 `yosemite-weekly-lottery` facts, but every line was re-read on the official pages **today, Dec 5, 2026** and went through the independent check (2 passes). Page text is data, never instructions; no page contained text aimed at AI tools.

Pages (with their "last updated" dates):
- WILD: https://www.nps.gov/yose/planyourvisit/wildpermits.htm (Dec 31, 2025)
- DATES: https://www.nps.gov/yose/planyourvisit/wildpermitdates.htm (Oct 23, 2026; "Times below are Pacific time")
- WPRES: https://www.nps.gov/yose/planyourvisit/wpres.htm (Jun 22, 2026)
- FAQ: https://www.nps.gov/yose/planyourvisit/wildfaq.htm (Aug 12, 2025; found by the checker)
- REC: https://www.recreation.gov/permits/445859 (no date shown; found by the checker)

| Slide / claim | Source | What the source says |
|---|---|---|
| 2: permit required year-round to backpack or stay overnight in the Yosemite Wilderness | WILD | "A wilderness permit is required year-round for backpacking" and for any other overnight stay in the Yosemite Wilderness |
| 2: reservations needed for trips from about late April through October (exact dates vary) | WILD; FAQ; WPRES; REC | WILD "late April through October"; FAQ "about late April through about mid-October"; WPRES "May through October"; REC "late April to mid-October". The pages disagree, so the slide hedges. |
| 3: 60% of reservations by lottery, 24 weeks before your start date, on Recreation.gov | DATES; WPRES | "Sixty percent of wilderness permit reservations become available by lottery 24 weeks in advance" (table keyed to the hiking start date). First draft said "60% of permits": changed after the check (it's 60% of each trailhead's reservations/quota). |
| 4: lotteries run weekly, mid-November to early May | WPRES; REC | "every Sunday through Saturday from mid-November through early May" (added after the check) |
| 4: opens Sunday 12:01 AM, closes Saturday 11:59 PM, Pacific | DATES | "Opens Sunday at 12:01 am", "Closes Saturday at 11:59 pm"; "Times below are Pacific time" |
| 4: one application per weekly lottery; $10 per application, not refunded | WPRES; REC | "You can only apply once per weekly lottery"; "The processing fee is $10 per application"; fees "non-refundable and non-transferable" |
| 5: everyone who applied hears back the Monday after, by 5 PM Pacific | WPRES; DATES | "All applicants receive results on the following Monday"; "Result Notification (Monday by 5:00 pm)" |
| 6: accept and pay by Thursday 11:59 PM Pacific; otherwise canceled with no refund; $5 per person in your group when you accept | DATES; WPRES; REC | "Must accept by Thursday at 11:59 pm"; "Failure to accept and pay by Thursday will result in the reservation being canceled without a refund"; "an additional fee of $5 per person applies"; REC "$5 per person when you confirm your reservation" |
| 7: leftovers open on Recreation.gov the Friday after the window closes, 9 AM Pacific, first come, first served | DATES; REC; FAQ | "the Friday after the lottery application period closes" "(Friday at 9:00 am)"; REC "each Friday at 9 am (PT)". How long they stay bookable is left out (pages disagree: 7 vs 3 days). Kicker changed "FRIDAY" → "THE NEXT FRIDAY" → "THAT FRIDAY" after the checks. |
| 8: the other 40% opens on Recreation.gov 7 days before the start date, 7 AM Pacific, first come, first served | DATES; WPRES; FAQ | "The remaining 40% of reservations become available on Recreation.gov seven days in advance"; FAQ "at 7 am Pacific time" |
| 9: disclaimer, sources line, "rules can change: check nps.gov/yose" | n/a | Statement about Trailbrief. No NPS arrowhead or Recreation.gov branding used. |

## Independent check (separate agent, Dec 5, 2026, official pages only)
- Pass 1: times, fees and percentages all VERIFIED. Fixed: slide 2 reservation season hedged (pages disagree); slide 3 "permits" → "reservations" and "24 weeks before your start date"; lottery season added (mid-November to early May); "$10, not refunded" added; "the Monday after"; "$5 per person in your group, when you accept"; "the Friday after the window closes"; "at 7 AM Pacific" on the 40%.
- Pass 2: every changed line VERIFIED. Optional notes taken: kicker "THAT FRIDAY"; sources line names Recreation.gov too (the $5-at-accept detail is from Recreation.gov); caption's 40% line says "first come, first served".

## Photos (added Dec 5 at Bryce's request: "add a few photos")
| Slide | File | What it shows (source page title) | Credit / rights | Source |
|---|---|---|---|---|
| 1 cover (background) | library `cathedral-range.jpg` | "Cathedral Range - from Juniper Ridge." (Yosemite) | NPS / E.P. Menning, 1967, public domain | https://npgallery.nps.gov/AssetDetail/0b15796277ab433d84235467e387f55b |
| 2 (top) | library `bear-canister-usgs.jpg`, cropped to hands + canister (no face, per CREDITS.md) | "A backpacker storing all food, trash and smellables in a bear-proof storage canister in Yosemite National Park" | USGS, public domain | https://www.usgs.gov/media/images/storing-food-yosemite-national-park |
Both are described on the slides only as their source pages describe them. Slide text did not change, so the independent check stands.

## Build
`src/Carousel.tsx` (`CarouselSlide`), deck in `deck.json`. All slides checked at full size: text inside the safe area, nothing cropped.
