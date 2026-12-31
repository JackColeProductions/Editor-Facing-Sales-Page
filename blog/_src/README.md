# Blog sources (the video-to-article factory)

One `.md` file per YouTube video. The file is a JSON block (video id, title,
description, lede, takeaways, FAQ, job links, CTA copy) followed by a line
containing only `---`, then the article body in Markdown (`##`/`###` headings,
paragraphs, `**bold**`, `[links](...)`, `-` lists, `1.` lists, `>` quotes).

Body tokens: `{{video}}` (the embed), `{{takeaways}}`, `{{cta}}`, `{{jobs}}`.

To publish a new video as an article:

1. Pull the transcript (the vidIQ connector in Claude: `vidiq_video_transcript`).
2. Write `blog/_src/<slug>.md` in the same shape as the existing files.
3. Run `node blog/_build/build.mjs`. It renders `blog/<slug>/index.html`,
   rebuilds `blog/index.html` and refreshes the blog block in `sitemap.xml`.
4. Commit the generated files with the source and push.

Never edit `blog/<slug>/index.html` by hand; it is overwritten on the next build.
