---
name: motion-upload-copy
description: Use when a rendered motion video needs upload text, such as titles, descriptions, captions, hashtags, cover frames and platform settings for Instagram Reels, TikTok or YouTube Shorts, and to produce UPLOAD.md
---

# Motion Upload Copy

Writes `UPLOAD.md`: the text the upload tool (`tools/publish`, parsed by `upload-md.mjs`) posts after the user approves the video, and the TikTok caption. This skill never posts anything itself.

## When to Use

- After `motion-video-qa` passes, before presenting Gate 6.
- When an existing project in `output/<channel-slug>/` has an MP4 but no `UPLOAD.md`.

## Inputs

- `.motion/creative-brief.md`: platforms, audience and channel.
- `.motion/script.md`: narration, sources and what was invented.
- `.motion/qa-report.md`: open review items.
- `out/[video-name].mp4`: format and duration.
- `out/cover.png`: the cover (frame 30, with badge and cover title). Name it as the cover in `UPLOAD.md`.

Cover every platform named in the brief, plus any the user asks for.

## Required References

Before writing any upload text, read `references/no-ai-tells.md` and `references/platform-limits.md` in this skill, plus the `Dilarang` section of `motion-video-plugin/channel-profiles/_base.md`, and apply them. Relying on memory does not count.

## Rules

1. **No new claims.** Every fact comes from the approved script and its source table.
2. **Lead with the hook.** The first sentence restates the video's strange action and fits the visible length below.
3. **Do not give away the reveal in the title or first sentence.**
4. **Name sources** by the length rule below. The full list stays in `.motion/script.md`.
5. **Never write AI disclosures in captions or descriptions.** Do not add lines such as "naskah/suara/ilustrasi dibuat dengan AI", "dibuat dengan bantuan AI", or "made with AI" in any caption, description, or pinned comment — the user handles AI labels manually.
6. **Write plainly.** No emoji bullets. End with the one call to action described below.
7. **Do not claim performance.** Hashtags are chosen from the topic unless account data was provided.

### Length and call to action

Every caption has three beats: a hook that stops the scroll, one line that makes the viewer need the answer, and one call to action.

Caption length and how sources are written come from the channel profile, section `Teks upload` (`motion-video-plugin/channel-profiles/<slug>.md`). A channel without a profile uses at most 300 chars on YouTube and Instagram and 150 on TikTok (without sources and hashtags), and one line with the main source.

**Call to action:** one specific line tied to this video, which a viewer could only answer after watching. Good forms:

- A real question about their own life: "Pernah lewat benteng tua di kotamu tanpa tahu ceritanya? Cerita di komentar."
- Sending it to someone: "Kirim ke teman yang selalu bilang sejarah itu membosankan."
- Taking a side: "Team pasukan bertahan atau pasukan pengepung?"

Never use a line that fits any video: "like dan share", "follow untuk konten lainnya", "Agree?", "Thoughts?", "Bagaimana menurut kalian?". Don't promise anything the video doesn't deliver. Write a different line for each video, and don't copy these examples.

**Facebook:** the Page posts the Instagram caption, unless `UPLOAD.md` has a `## Facebook` section with a `**Caption:**` block. Write that section only when the channel profile asks for it (same text, its own call to action).

**TikTok** also fits the hook and the call to action in its 150 chars, so the caption works without tapping "more".

### Open review items

- If a review item (for example a claim still marked LEMAH in the fact gate) is still open in `.motion/qa-report.md`, repeat that warning at the top of `UPLOAD.md`.

### Series episodes

- **Title:** series name, episode number and title, for example "Series <Nama> 2: <Judul>". Other title options may drop the series name.
- **Description:** end with one line of position and what comes next: "Bagian 2 dari 7 series <Nama>. Episode 3: <Judul berikutnya>." The next title must match the series bible. The last episode names the series as complete instead.
- **Call to action:** may be the episode's own dilemma, worded as a reflection on what the person in the story faced ("Kalau kamu di benteng itu, kamu bertahan atau mundur? Tulis di komentar."). Never a dare or a joke at a real group's expense.
- **TikTok:** keep "bagian N dari M" inside the visible 150 characters.
- **Disclosure:** say that "kamu" and the choice at the end are an invitation to imagine (do not add any AI/voice/illustration disclosure line).
- **Playlist:** add a YouTube playlist and an Instagram or TikTok series/collection setting under Settings, named after the series.
- **Stage series:** title as "<Title> | <Series> Tahap N" on YouTube, "tahap N dari M" in the description, and `out/cover.png` as the Instagram cover under Settings.

### Pinned comment

Every `UPLOAD.md` ends with a `## Pinned comment` block. The upload tool posts it as the first comment on YouTube (once the video is public), on the Instagram Reel and on the Facebook Page Reel (`tools/publish/comments.mjs`). The user pins it by hand, since no API can pin.

- **What it says:** one extra true detail from the script's source table that the video left out, or the first answer to the call to action ("Cerita di komentar" needs a comment to start the thread). No new claims, same rule as the captions.
- **Length:** at most 300 characters. No hashtags, no links, no emoji bullets.
- **Same text everywhere:** one comment for all three platforms, in the channel's language.

## Platform Limits

Check for current limits when in doubt; platforms change them.

| Platform | Title | Description or caption | Visible before "more" | Hashtags |
|---|---|---|---|---|
| Instagram Reels | No title field; use as cover text | 2,200 chars | ~125 chars | 3–5 |
| TikTok | None | 4,000 chars | ~150 chars | 3–5 |
| YouTube Shorts | 100 chars, ~70 visible | 5,000 chars | ~100 chars | 1–5 |

## Settings to Include

- **Cover:** frame timestamp and what it shows.
- **TikTok:** auto-captions off when captions are burned in; AI-generated label off (code-made video).
- **Instagram:** AI label Off (Randy, 9 Dec 2026: the label is only for pure AI-generated video or photos; code-made animation with ElevenLabs voices is not). To tag accounts on the Reel (a museum, historian or source shown in the video), add `Tag people: @handle` with one or more `@handle`s; the upload tool reads only the handles and tags them through the API. Leave the line out when nobody is tagged.
- **YouTube Shorts:** audience, category, and the altered-content answer. Check YouTube's question against the video; a cartoon that shows no realistic people or events normally answers No.

## Deliverable & Gate

Write `UPLOAD.md` in the project root using `motion-video-plugin/templates/upload-copy.template.md`. Check character counts, including the body limit above and the 300-character pinned comment, and hashtag counts with a script, not by eye. Fill the template's `Skill dipakai` line only after reading the required references. This skill runs after `motion-video-qa`, so that line is the audit record.

Then add or update the video's row in `output/<channel-slug>/README.md`, creating that file from `motion-video-plugin/templates/channel-index.template.md` for a new channel. Leave the platform boxes unchecked; only the user marks an upload as done.

Present it together with the MP4 at Gate 6. Nothing is posted until the user approves. After approval the upload tool schedules YouTube and the server autoposts Instagram, Threads, Facebook and the comments from this file (Mac renders first go to CT 109 with `tools/publish/upload-to-publisher.sh`); TikTok goes through the content dashboard. Do not post, schedule or send anything yourself.
