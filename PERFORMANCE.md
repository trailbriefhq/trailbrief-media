# Video performance (weekly review)

Updated every Monday morning by the scheduled task **"Trailbrief: weekly video review"**. It reads how each video did, logs the numbers in `analytics/metrics.json`, keeps the scoreboard below, and turns patterns that really hold into guidance in `STYLE.md` ("From the numbers").

This repo is public, so only platform numbers go here (views, likes, comments, shares, saves). Email sign-ups, sales and anything about customers never go in this repo; they appear only in Bryce's weekly note.

## Where the numbers come from
- Buffer's per-post metrics (`list_posts` / `get_post` with `includeMetrics`), for the posts Buffer published. Buffer refreshes them about once a day, so they can lag by up to ~24 hours.
- Each post is matched to a video by the Buffer IDs in `posted.json`, or else by the video link in the post (`videos/YYYY-MM/YYYY-MM-DD-slug.mp4`). Type and style come from the slot in the site repo's `tools/videos/calendar.json`; length from the video itself.
- Buffer gives counts, not watch time. Average % watched (the strongest signal for Shorts) lives only in YouTube Studio, TikTok Studio and Instagram Insights. If Bryce sends a screenshot of one, log it under the video in the scoreboard notes.

## How a video is scored
- A snapshot every Monday for every video posted 1–30 days ago (every metric field Buffer returns, plus `metricsUpdatedAt`).
- A video's score is its first snapshot taken when it was **7–13 days old** (the "7-day" number). Once set, it doesn't change. Videos under 7 days old are "early" and never used for conclusions.
- Per platform, never mixed (TikTok, Instagram and YouTube audiences behave differently):
  - **Views** (or plays; impressions or reach if Buffer has no views for that platform, and say which).
  - **Engagement rate** = (likes + comments + shares + saves) ÷ views, using whichever of those Buffer returns.
  - **Shares + saves per 1,000 views**: the clearest sign that people found the video worth keeping or passing on.
- Never invent or estimate a number Buffer didn't return. A missing metric is "n/a".

## When a pattern counts
- Groups compared: **style** (AI voice vs. text + music), **type** (story, permit, gear, mountains, safety, website), **length** (under 30 s vs. 30 s and up), and the hook or opening line when a clear difference stands out.
- A finding needs **all** of these:
  1. At least **3 scored videos in each group**.
  2. The group's **median** 7-day views **and** median engagement rate are at least **1.5×** the other group's.
  3. On at least **2 of the 3 platforms**.
- Medians, so one lucky or unlucky video can't decide anything. New accounts get tested on small audiences first, so views can swing 10× between videos for no clear reason.
- Short of that, the answer is "too early to call", and nothing changes.
- A single video doing far better or worse than the rest gets a short "why, maybe" note (hook, topic, first 2 seconds, length), clearly labeled a guess. It isn't a rule.

## What a finding can change
- It adds a dated line to **"From the numbers" in STYLE.md**, with the evidence (groups, counts, medians, platforms). Video runs use those lines for choices that are Claude's call: voice vs. text, the hook, length, pacing, how much map vs. photos.
- It never overrides Bryce's own feedback, the honesty rules or `AUTOMATION.md`: every fact sourced and independently checked, never salesy, AI labels, "trailbrief.app" in full, at least one website video a week, no fake numbers.
- Topic-mix changes (more of one type, less of another) are **suggestions for the next calendar batch**, listed in the findings log and in Bryce's note. The calendar itself only changes in a chat with Bryce.
- When a later review shows a finding stopped holding, mark it "no longer holds (date)" in both places.

## Scoreboard (7-day numbers)
| Posted | Video | Type | Style | Length | TikTok views | IG views | YT views | Eng. rate TT / IG / YT | Shares+saves per 1K TT / IG / YT | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| Nov 25 | grand-canyon-toll | story | voice | 43.0 s | 300 | 133 | 114 | 5.7% / 2.3% / 2.6% | 3.3 / 7.5 / n/a | Scored Dec 4 at 9 days. |
| Nov 26 | two-lotteries-closing | permit | voice | 37.0 s | 239 | 136 | 29 | 4.6% / 2.9% / 6.9% | 4.2 / 14.7 / n/a | Scored Dec 4 at 8 days. YouTube 29 views, about 4–6× below the other two. Why, maybe (guess): a deadline for two specific lotteries only matters to people already planning those trips. |
| Nov 27 | everest-name | story | voice | 39.5 s | 349 | 1,227 | 181 | 4.0% / 2.8% / 0.0% | 0.0 / 5.7 / n/a | Scored Dec 4 at 7 days. Most views of the three on all 3 platforms; Instagram about 9× the other two. Why, maybe (guess): the hook names the best-known mountain on Earth and asks a question most people have never thought about. |

Views are Buffer's `views` on every platform. Shares + saves per 1K: TikTok is shares only (Buffer returns no TikTok saves); YouTube is n/a (Buffer returns no YouTube shares or saves).

## Findings log
- **2026-11-30, first snapshot.** 5 videos logged (Nov 25–29: grand-canyon-toll, two-lotteries-closing, everest-name, angels-landing-chains, whitney-first-climb). All are 1–5 days old, so all early and none scored. Too early to call anything (need 3+ scored videos per group). What the groups look like so far: all 5 are AI voice + music and 37–45 s long; 4 are stories, 1 is a permit video. Voice vs. text needs 3 scored text-only videos: Dec 3, Dec 4 and Dec 8 are the planned ones, and Dec 8 is only 6 days old at the Dec 14 review, so Dec 21 is the first review where all three count (Dec 14 only if the Dec 6 website video is also text-only). Length can't be compared yet: nothing posted or scheduled is under 30 s (Dec 1 is 38 s, Dec 3 is 33.5 s). Data note: Buffer last refreshed the Whitney TikTok numbers 3 minutes after it posted (4 views), so that snapshot means nothing yet.
- **2026-12-04, extra run (Friday; the review normally runs Mondays).** Snapshot of 10 videos posted Nov 25–Dec 3; 5 new in the log: half-dome-cables, ten-essentials, aconcagua-fitzgerald, yosemite-weekly-lottery, badwater-to-whitney. First scores, set by the 7–13-day rule: grand-canyon-toll (9 days), two-lotteries-closing (8), everest-name (7). Monday Dec 7 adds snapshots but doesn't re-score these three. Not logged: would-you-climb-matterhorn (posted today, 0 days old; first snapshot Dec 7), the Nov 23 intro posts (posted directly on the platforms, no Buffer ID in posted.json and no video link), carousels, and a captionless Instagram video from Dec 2 posted directly on Instagram (no link to a trailbrief-media file).
  - **Pattern test: too early to call** (need 3+ scored videos per group). All 3 scored videos are AI voice and 30 s or longer; 2 story, 1 permit. Standouts, guesses only: everest-name on Instagram (1,227 views vs. 133 and 136) and two-lotteries-closing on YouTube (29 vs. 114 and 181); reasons in the scoreboard notes.
  - **Where the groups stand.** Voice vs. text: the only text-only video so far is yosemite-weekly-lottery (Dec 3, scored Dec 14). Dec 4 changed to voice (Bryce, Dec 3), so the only planned text-only videos that aren't website videos are Dec 3 (permit) and Dec 8 (story); a third isn't on the calendar. The Dec 6 and Dec 7 website videos are marked text in calendar.json; if they go out text-only, Dec 14 would have 3 scored text videos, but 2 would be website videos, so the comparison would mostly measure topic. Length: would-you-climb-matterhorn (24.2 s) is the first video under 30 s; 2 more are needed.
  - **Suggestion for the next calendar batch:** to answer voice vs. text and short vs. long with numbers, plan at least 1 more text-only video that isn't a website video, and 2 more videos under 30 s. The calendar only changes in a chat with Bryce.
  - **Data notes.** ten-essentials on TikTok shows views 0 and reach 0 at 3 days, but also 1 like and 1.4 min watched (Buffer refreshed it Dec 4 13:20 UTC). Those numbers contradict each other, so check TikTok Studio before reading anything into it. TikTok reach is 0 on yosemite-weekly-lottery and badwater-to-whitney despite views (angels-landing-chains also showed 0 on Nov 30, now 393), so TikTok reach from Buffer isn't reliable early; scoring uses views. Instagram views barely moved after the Nov 30 snapshot (everest-name 1,226 → 1,227; grand-canyon-toll 133 → 133; two-lotteries-closing 136 → 136); TikTok kept growing slowly (everest-name 276 → 349).
