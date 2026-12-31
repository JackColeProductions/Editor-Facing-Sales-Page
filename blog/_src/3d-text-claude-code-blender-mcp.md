{
  "slug": "3d-text-claude-code-blender-mcp",
  "videoId": "7fuWdhvkDWg",
  "videoTitle": "I Made 3D VFX in Claude Without Knowing Blender",
  "publishedAt": "2026-12-01T16:00:03Z",
  "duration": "PT10M50S",
  "durationLabel": "11 min",
  "kicker": "Tutorial",
  "title": "How to Make Tracked 3D Text in Claude Code With the Blender MCP (No Blender Experience Needed)",
  "shortTitle": "Tracked 3D text in Claude Code with the Blender MCP",
  "description": "Step-by-step: connect Claude to Blender with the MCP, give it a ChatGPT mockup as a style bible, voice-note the brief, and iterate with notes until you have camera-tracked, lit, hand-masked 3D text in your footage.",
  "lede": "I had never opened Blender in my life. Four drafts and a few voice notes later, Claude Code had camera-tracked my iPhone shot, built nine hidden lights inside the letters and masked my hand in front of the text. Here is the whole process, including the mistake that cost me three drafts.",
  "keywords": ["claude blender mcp", "claude code blender", "3d text video", "ai 3d animation", "blender mcp tutorial", "claude code video editing", "ai motion graphics"],
  "takeaways": [
    "The whole scene (3D text, camera tracking, lighting, hand masking) was built by Claude Code through the Blender MCP. Blender is free; the only cost is your Claude plan.",
    "Make a mockup first. Drop a frame of your footage into ChatGPT, ask for five looks, pick one. That image becomes the style bible every draft is measured against.",
    "Voice-note the brief instead of typing a prompt: what is in the folder, what it should look like, use Blender to track and light it, and mask anything in front of the text.",
    "Never start over. Watch the draft, roast it with timestamps and screenshots, and send notes in the same session. V1 was bad; V4 was flawless.",
    "Lock your iPhone to one lens before you film. Pinch-zooming mid-shot broke the track for three drafts.",
    "Save the fixes as a skill file. The shot that opens the video was a one-shot because every lesson from the first attempt was already written down."
  ],
  "faq": [
    { "q": "Do I need to know Blender to do this?", "a": "No. Jack had never used Blender before this project. Claude Code drives Blender through the MCP: it did the camera track, built proxy geometry for the desk and keyboard, placed the lights and rendered the scene. You review the result and give notes." },
    { "q": "How do I connect Claude to Blender?", "a": "Install Blender (free), open the Claude desktop app and add the Blender connector, then enable the MCP server from Blender's preferences. It has to be the desktop app, not the browser. If you get stuck, ask Claude to walk you through its own setup." },
    { "q": "How long did the 3D text scene take?", "a": "Four drafts over one evening and the next morning: started at 8:45pm, final version back at 2:20pm the next day. Most of that was render time while Jack slept, ran and worked. Hands-on time was a handful of voice notes." },
    { "q": "Why did the text slip in the first few seconds?", "a": "The shot was filmed on an iPhone and pinch-zoomed from the 0.5x ultra-wide to the main lens in the first three seconds. Blender assumed one lens for the whole clip, so the track was wrong until the zoom finished. Lock the camera to one lens before filming." },
    { "q": "Can I get the skill file instead of iterating myself?", "a": "Yes. The finished skill, with the lens, masking and lighting fixes baked in, is in the AI skills library inside Video Production+ (VP+). Membership is $24 for the first month. If budget is tight, upgrade your Claude plan first and iterate yourself; everything in the video is reproducible." }
  ],
  "jobLinks": [
    { "path": "/jobs/motion-design-video-editing-jobs", "label": "Motion design" },
    { "path": "/jobs/entertainment-video-editing-jobs", "label": "Entertainment" },
    { "path": "/jobs/short-form-video-editing-jobs", "label": "Short form" },
    { "path": "/jobs/long-form-video-editing-jobs", "label": "Long form" }
  ],
  "cta": {
    "title": "Skip the four drafts. Download the skill.",
    "body": "The Tracked 3D Text skill from this video (lens handling, hand masking, lighting notes and all) lives in the VP+ AI skills library, alongside the marketplace where clients post paid motion design and editing jobs every day."
  }
}
---
{{video}}

The scene at the top of that video, the glowing 3D text sitting on my desk with my hand passing in front of it, was built entirely inside Claude Code. The text, the motion tracking, the lighting and the mask were all done through the Blender MCP. I have never used Blender. I have done zero 3D animation in my career. Before this project the closest I had come to a 3D model was a video game.

It did not get there on the first try. The first version had the text bleeding straight through my hand and my finger disappearing. It took four drafts. This article is the whole process, step by step, including the filming mistake that cost me three of those drafts so you do not repeat it.

{{takeaways}}

## Step 1: Film a shot with some movement in it

Blender needs camera movement to track, so a locked-off tripod shot will give it nothing to work with. I shot mine on an iPhone: walking up to my desk, sitting down, putting my thumbs up. I deliberately made it hard. I wanted to see how Claude would handle the tracking, the creation of the 3D text, and masking a moving object (my hand) in front of the text.

This is also where I made my biggest mistake, and we will come back to it in Step 5.

## Step 2: Connect Claude to Blender

Everyone assumes this is the hard part. It took me about five minutes. Blender is completely free, so nothing in this workflow costs money beyond your Claude subscription. In theory you can do it on a $20 plan; you will probably hit your limits. I am on the $200 plan.

The setup is: open the Claude desktop app (it has to be desktop, not the browser), add the Blender connector, then go into Blender's preferences and enable the MCP server so Claude can talk to it. If you get lost, just ask Claude to tell you how to connect itself to Blender. Once it is connected, Claude can effectively take control of Blender and do all the 3D work I personally do not know how to do.

## Step 3: Make a mockup before you touch Claude

This is the step most people skip, and it is why they get slop. If you type "make me some cool 3D text" you will get exactly that: generic 3D text.

Instead, before I opened Claude at all, I grabbed a single frame from my footage, dropped it into ChatGPT and sent it a voice note describing the look I wanted. I asked for five mockups of glowing text that just said "3D TEXT". I liked the warm yellow one, so I asked for five more in that exact style and settled on one.

That image becomes the **style bible**. Every draft Claude produces gets measured against it, and that matters enormously later on because it gives the agent something objective to check its own work against.

## Step 4: Voice-note the brief, do not type a prompt

I do not write prompts. I am a voice-note maxer. I dragged the mockup into Claude Code, pointed it at the folder containing my clip, and talked for a minute. Four things in that voice note did the heavy lifting:

1. **What is in the folder.** The raw clip, the mockup, and what each one is for.
2. **What it should look like.** "Match this mockup."
3. **Use Blender to track it and light it.** Name the tool and the job.
4. **Mask my hand.** I told it I put my thumb up in the shot and I wanted my entire hand masked convincingly in front of the text.

Then Claude wrote itself an eight-step plan, and this is where it got interesting. It worked out on its own that I had filmed on the 0.5x ultra-wide lens rather than the main camera. It camera-tracked the whole shot inside Blender to roughly one pixel of error across 403 frames. It built invisible proxy copies of my desk, keyboard, microphone and plant so the light from the text would have surfaces to land on. Then it hid nine lights inside the letters, which is where the glow on the keyboard in the final shot comes from. I did not know any of that was a thing.

While it rendered, I played video games. About fifty minutes later V1 was back, and it was not good. The finger disappeared, the text bled through my hand. Good foundation, poor effort.

{{cta}}

## Step 5: Give notes, never start again

This is the step that turns AI slop into something you would actually ship. Your first version will not be good. Mine was not. The move is to stay in the same session and **roast the draft with specifics** rather than re-prompting from scratch.

The next morning, before a run, I sat down and went through V1 against the mockup. Every note followed the same pattern: here is the timestamp, here is a screenshot, here is what is wrong, here is what good looks like. The light was far too blown out. The text was sitting behind the keyboard instead of above it. My finger kept vanishing. I also bumped the model up to the stronger tier for the second pass and finished with one line:

> The reference is the style bible. Do not deviate.

Claude went back and measured its own letters against the mockup pixel by pixel. It found they were about one and a half times too bright and corrected them. V2 came back while I was out running, and the text looked infinitely better. The light spill onto the keyboard was there. But the track glitched between roughly two and four seconds.

So I did the same thing again. This time Claude did something I did not ask for: it wrote itself a small tool to measure, frame by frame, how far the text was slipping against my keyboard. V3 was closer still, and still glitchy in the first few seconds.

For V4 I told it I needed its best work and asked it to find a tracking point it could guarantee would hold for the first four seconds. It went and found the real cause, which was my filming mistake.

### The mistake: I pinch-zoomed mid-shot

In the first three seconds of the clip my phone switched from the 0.5x lens to the main lens because I pinch-zoomed. Blender assumed one lens for the entire clip, so for those three seconds it was tracking the wrong lens. Everything after the zoom was fine, which is why the glitch always lived at the start.

The fix for next time is simple: before you film, go into Settings, Camera, Record Video and lock the camera to one lens. No pinch zoom. Claude resolved the track anyway, and V4 was flawless: 3D text perfectly tracked, orange glow spilling under the keyboard, my hand masked cleanly in front of the letters.

## The timeline, honestly

I started at 8:45pm on a Sunday. V4 came back at 2:20pm on Monday. Across that window I was playing games, sleeping, running, showering and doing my normal work running [Video Production+](/). The hands-on part was a handful of voice notes. The agent did the rest in the background.

## Step 6: Save the fixes as a skill

Everything I corrected across those four drafts (the lens handling, the hand masking, the lighting levels against the reference) is now written into a skill file. The next time I want tracked 3D text, I do not fix any of that again. The shot that opens the video was a genuine one-shot, because every lesson from the first attempt was already in the skill.

That is the real lesson of this project. Iterating is not wasted time if you capture the result. The workflow compounds.

{{jobs}}

## Do it yourself, or skip to the skill

You can reproduce everything in this article. Put a clip in a folder, make a mockup in ChatGPT, connect Claude to Blender, voice-note the brief, and expect three or four iteration cycles. Then save what you learned as a skill.

If you would rather skip the hard part, the finished Tracked 3D Text skill is in the [AI skills library inside VP+](/#ai-skills), next to the marketplace where clients post new editing and motion design jobs every day. Membership is $24 for the first month.

And I will be straight with you, the same way I was in the video: if money is tight and you are choosing between a community and more Claude usage, upgrade your Claude plan. Everything here can be done with trial and error. If you want the next step in that direction, read [how to clone any editing style in Claude Code](/blog/clone-any-editing-style-claude-code), which uses the same note-giving loop on a full edit.
