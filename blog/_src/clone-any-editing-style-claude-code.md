{
  "slug": "clone-any-editing-style-claude-code",
  "videoId": "BBBxTAMWcKk",
  "videoTitle": "How to Steal Any Editing Style With Claude Code",
  "publishedAt": "2026-11-28T16:00:11Z",
  "duration": "PT11M14S",
  "durationLabel": "11 min",
  "kicker": "Tutorial",
  "title": "How to Clone Any Editing Style With Claude Code in Two Prompts (6-Step Workflow)",
  "shortTitle": "Clone any editing style with Claude Code",
  "description": "A six-step Claude Code workflow for cloning a creator's editing style onto your own footage: pick a clean reference, voice-note the brief, make Claude measure everything, give notes instead of re-prompting, and save it as a skill.",
  "lede": "No Premiere, no Resolve, no After Effects. In two prompts Claude Code rebuilt a creator's entire design system (fonts, keyframe curves, music mix, sound design) onto my footage, and the video you are watching was edited with the skill that came out of it. Most people get slop because they skip step three and quit at step five.",
  "keywords": ["clone editing style", "claude code video editing", "how to edit videos with claude", "claude code remotion", "ai video editing", "claude code skills", "editing style with ai"],
  "takeaways": [
    "Pick a clean reference, not a flashy one. You are cloning a design system (fonts, colours, pacing, keyframe curves), not individual effects.",
    "Work locally in the Claude desktop app: one folder with your raw footage and the reference video, and point Claude Code at it.",
    "Voice-note the brief. Tell it what is in the folder, make it break the style into measurable parts, let it fetch its own assets online, and say where to go hardest (the hook).",
    "Make it measure, not guess. Claude contact-sheeted the reference every half second, matched fonts, fitted the keyframe curve from 119 frames and found the music sits 13 dB under the voice.",
    "V1 will be rough. Do not re-prompt. Watch it, screenshot every problem, voice-note the notes in the same session. V2 was shippable.",
    "Save the result as a skill file so every future video starts from the polished version, not from V1."
  ],
  "faq": [
    { "q": "Do I need to know how to code to edit with Claude Code?", "a": "No. You point Claude Code at a folder containing your footage and the reference video and describe what you want. It installs what it needs (in this case Remotion, a programmatic video framework) and writes the edit itself. Jack has never written the code by hand." },
    { "q": "Where do you find editing styles to clone?", "a": "Jack recommends X (Twitter) over YouTube. Look for clean, well-designed edits with a consistent system of fonts, colours and animation rather than heavy effects. Download the reference and put it in the project folder next to your raw footage." },
    { "q": "Why does the first draft look like AI slop?", "a": "Because the agent has not been told what is wrong yet. In the video V1 had text over Jack's face, a near-grayscale grade, loud music and captions that wobbled by a pixel. All four were fixed in one round of notes with screenshots and timestamps, without starting a new session." },
    { "q": "What is Remotion and do I have to install it?", "a": "Remotion is an open-source framework that renders video from React code, frame by frame in Chrome. You do not install it yourself; Claude Code finds and installs it when it decides it needs it. The one-pixel caption wobble in V1 came from Chrome snapping slow-moving text to whole pixels, which Claude then fixed." },
    { "q": "If anyone can clone any style, why would a client still need an editor?", "a": "Because the client does not want to sit in Claude all day giving notes any more than they wanted to sit in Premiere. Video is in more demand than ever; what is changing is the tool. The editors winning right now direct these workflows for clients. VP+ posts those clients' jobs every day." }
  ],
  "jobLinks": [
    { "path": "/jobs/short-form-video-editing-jobs", "label": "Short form" },
    { "path": "/jobs/long-form-video-editing-jobs", "label": "Long form" },
    { "path": "/jobs/business-finance-video-editing-jobs", "label": "Business" },
    { "path": "/jobs/retainer-video-editing-jobs", "label": "Retainers" }
  ],
  "cta": {
    "title": "Get the exact skill file from this edit.",
    "body": "The style skill built in this video is in the VP+ AI skills library, and we drop new skill files for the community all the time. Membership also unlocks the marketplace, where paying clients post new jobs every single day."
  }
}
---
{{video}}

You can now clone any editing style you want without Premiere Pro, DaVinci Resolve or After Effects, directly inside Claude Code. Most people mess this up. They type "copy this style", hit send, get back something ugly, and conclude Claude Code is a worse workflow than their non-linear editor.

Video has always been edited inside software, and software is built with code. It works. You just need a workflow. In this article I will show you how, in two prompts, I cloned a creator's entire editing style onto my own footage: the fonts, the keyframes and animations, even the music and sound effects. The video embedded above was itself edited inside Claude Code with the skill I saved at the end of this process.

I have coached over 4,000 video editors in the past three and a half years and I run [Video Production+](/), a freelance video editing marketplace. Here are the six steps, and step five is the one that turns slop into something you would actually send a client.

{{takeaways}}

## Step 1: Choose a clean reference, not a flashy one

Most people go to YouTube for editing styles. I think that is the wrong place. X is by far the best place to find great editing styles right now, because the best motion designers and editors post their work there.

The reference I used was a recent video from a creator whose style is clean: nice motion graphics, some motion-tracked text, 3D camera moves that feel considered, nothing too intense. That is exactly what you want. You are not looking for crazy effects. You are looking for a **design system**: the fonts, the colours, the pacing and the way the keyframes move. Download it with any free downloader and keep it with your project.

## Step 2: Work locally, in one folder

Do not do this in Claude on the web. Download the Claude desktop app, make a folder and put two files in it: your raw footage and the reference video. I named mine "sample style" with three exclamation marks. Open Claude Code and point it at that folder.

You do not need to know any code. You do not need a list of GitHub repositories to feed it. Claude will go and figure out the tooling itself (in this case it chose Remotion, a framework that renders video from code). Your job is to give it a quality input and a quality brief.

## Step 3: Voice-note the brief instead of typing a prompt

I do not type my prompts. I talk them. I watched the reference back and spent a couple of minutes explaining what I liked and what I wanted. Four things in that voice note did the real work:

1. **What is in the folder.** The raw footage, the reference, and which is which.
2. **Break the style into things it can measure.** Pacing, motion graphics, keyframe curves, sound effects, music.
3. **Permission to find its own assets online.** This is huge. Fonts, sound effects, music beds.
4. **Where to go hardest.** I told it the first thirty seconds, the hook, mattered most.

I also told it never to use linear keyframes, and to give every animation a proper S-curve. Then I sent it.

## Step 4: Make it measure everything, not guess

What Claude did next is the reason I made the video. It did not just "watch" the reference. It measured it.

It compared frames of the reference against my footage to work out how to rebuild each animation in my project. It screenshotted the whole reference into contact sheets, and through the hook it sampled a frame every half second, not every few seconds. It identified and matched the fonts. It tracked one animated card frame by frame and fitted the exact easing curve from 119 frames, so the animation quality in my clone matched the reference instead of approximating it. (If "cubic bezier" means nothing to you, that is fine. It worked it out from the frames.)

It measured the mix too: the music sits 13 dB under the voice, and right before the big reveal the reference cuts to total silence and then builds a riser and an impact on a new track. Claude rebuilt that. Here is the catch: Claude cannot hear anything. It mixes music **by numbers**, which is exactly why you make it write every measurement to a file and then read that file. If there are no numbers in it, it guessed.

About forty-five minutes later it had cut 21 pauses, taken my 63-second take down to 56 seconds without losing a single word, and rendered V1.

{{cta}}

## Step 5: Give notes in the same session. Do not start over.

V1 was not bad. It also needed work: text landed on my face, the grade was so dark it was nearly grayscale, the music was too loud, and the captions had the tell-tale AI wobble where text hovers up and down by a pixel.

This is exactly where most people quit. They look at a first draft and decide AI cannot edit. You are one, two, maybe three iteration cycles away from a result you would ship. The method is simple:

- Watch V1 once, thoroughly. Pause on every problem.
- Screenshot each one and drag the screenshots into the same session.
- Send one big voice note with the notes. Not a new prompt. Not a new session.

I sent eight screenshots and a long voice note: the grade is far too dark and flat; never under any circumstances let text or graphics overlap the speaker's face; the captions flicker; the music needs to sit under the voice.

Did it fix any of it? All of it. It tracked a box around my head, face, ears and hair so every graphic is placed to the left or right of me, then rendered a test pass that painted my head green and the text red and literally counted the overlaps. The wobble turned out to be Remotion rendering every frame in Chrome, and Chrome snapping slow-moving text to whole pixels; it fixed the sub-pixel motion and the word timing. The music it could not hear now sits where I asked. Then it wrote every one of my notes into the style file as a rule, which is what makes step six work.

Total time I personally spent, across both rounds, was under twenty minutes of talking. The rest happened on a side panel while I did other work. V2 landed half an hour later and it was a good edit.

> Voice note, plus screenshots, plus knowing what good looks like so you can articulate it to the agent. That is the entire meta.

## Step 6: Save it as a skill file

Once V2 is where you want it, save the whole thing as a skill. You have just spent two rounds teaching Claude a style; the skill captures it in a repeatable file so the next video starts at the polished version rather than at V1. Because it had already written my notes into the style file, the skill was essentially done the moment I asked for it.

That skill then edited the video embedded at the top of this page. It will edit the next one too.

## "If anyone can clone any style, why would a client need me?"

I get this comment on every AI editing video, and it deserves a straight answer. Your client does not want to sit in Claude all day going back and forth, the same way they never wanted to sit in Premiere. Outsourcing exists because people value their time. What changed is the tool, not the demand. Video is in more demand than it has ever been.

What is changing is who gets the work. The editor who can direct this workflow, who knows what good looks like and can articulate it, now delivers faster and at a higher level than the editor who insists on doing every keyframe by hand. I wrote more on that in [who is still getting paid as AI absorbs basic editing](/blog/ai-video-editing-who-still-gets-paid).

{{jobs}}

## Try it this week

Download one clean reference. Put it in a folder with a raw clip. Voice-note the four-part brief. Make Claude write its measurements to a file. Watch V1, screenshot everything wrong, send the notes. Save V2 as a skill.

If you want to skip straight to the skill from this edit, it is in the [AI skills library inside VP+](/#ai-skills), where we drop new skill files for the community constantly. You also get the marketplace, with new jobs from paying clients every single day. Despite what X tells you, there are countless businesses, agencies and creators looking for great editing talent right now. The job board is public to read at [hiring.videoproduction.plus/jobs](https://hiring.videoproduction.plus/jobs), and membership is $24 for the first month.
