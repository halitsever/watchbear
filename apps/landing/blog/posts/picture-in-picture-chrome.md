---
title: How to use picture-in-picture in Chrome on a computer
seoTitle: "Picture in Picture in Chrome: Turn It On, Fix It, Open Two"
description: How to float a video in Chrome, a test clip that shows whether your browser or the site is the problem, and what works when you want two videos.
dek: Play the video, click the Media control button at the top right of Chrome and choose Enter picture-in-picture. No extension needed. If that does nothing, the test clip below tells you where the problem is.
excerpt: The media control button, the right-click menu, Google's extension and automatic picture-in-picture, with the settings that control them.
date: 2026-11-28
updated: 2027-01-02
image: picture-in-picture-chrome.jpg
imageAlt: A laptop playing a film on a small tray table on a bed, with a lamp and a snowy window behind it
photo:
  author: Sara mazin
  url: https://www.pexels.com/photo/a-laptop-in-a-bedroom-20079937/
cta:
  title: Watch it with friends instead
  text: Watchbear keeps everyone's player on the same second and puts the chat beside the film. Add it to Chrome and start a room.
related:
  - chrome-side-panel
  - chrome-hardware-acceleration
faq:
  - q: How do I turn on picture-in-picture in Chrome?
    a: Play a video, select the Media control button at the top right of Chrome, then Enter picture-in-picture. The video moves to a small floating window you can drag anywhere on the screen.
  - q: What is the picture-in-picture shortcut in Chrome?
    a: Google's Picture-in-Picture Extension adds one, Alt + P, or Option + P on macOS. Without the extension, use the Media control button or the right-click menu.
  - q: What is automatic picture-in-picture in Chrome?
    a: A permission that lets a site move its video into a floating window by itself when you switch away from the tab. It only works on sites whose developers support it, and you can allow or block it per site.
  - q: Why is picture-in-picture not showing in Chrome?
    a: The site's player may not offer it, a video has to be playing for the media control button to appear, or the site may block it. Try the right-click menu or Google's extension, and update Chrome.
  - q: Can I have multiple picture-in-picture videos in Chrome?
    a: Not in one Chrome. A second video takes over the floating window, also from another tab or a separate private session. Two windows stay open only when a second Chrome runs with its own data folder. That is what we saw in Chrome 159.
  - q: Does picture-in-picture work on a Chromebook?
    a: Yes, for videos in Chrome. Chrome on a Chromebook has the same right-click option, and Google's Picture-in-Picture Extension installs there from the Chrome Web Store like on any computer.
  - q: Does picture-in-picture work on YouTube in Chrome?
    a: Yes. Start the video, then use the Media control button, or right-click the video twice so Chrome's own menu appears instead of YouTube's, and choose Picture in picture.
---

Picture-in-picture takes a video out of its tab and floats it in a small window that stays on top of everything else. You can keep a talk, a match or a tutorial in a corner while you write an email, switch tabs or use another app entirely. Chrome on a computer supports it without installing anything.

The steps below come from Google's help page, [Control your music, videos, and more](https://support.google.com/chrome/answer/9692215), read on 2 January 2027, plus Google's own picture-in-picture extension.

## Test it here first

Float this clip. If it works, your browser is fine and the player on the other site is the problem.

<div id="pip-test" class="countdown teleparty-fix pip-test" hidden>
<video muted playsinline aria-label="Test clip with a running clock"></video>
<button type="button" data-t="go">Float the test clip</button>
<div aria-live="polite">
<p class="cost" data-t="result"></p>
<ul data-t="steps"></ul>
</div>
</div>
<script src="pip-test.js" defer></script>
<noscript><p>The test clip needs JavaScript.</p></noscript>

## Way 1: the Media control button

This is the method Google documents, and it works on most sites.

1. Play a video in a tab.
2. At the top right of Chrome, next to the address bar, select **Media control**. The button appears while something is playing.
3. Select **Enter picture-in-picture**.

The video jumps into a floating window. Drag it to move it. You can now switch tabs or apps, and the video keeps playing on top. Close the floating window when you want the video back in its tab.

The same Media control button also lets you pause and skip without going back to the tab, which is handy on its own.

## Way 2: the right-click menu

Chrome's own right-click menu on a video has a **Picture in picture** option. Some sites replace the right-click menu with their own. On YouTube, for example, the first right-click opens YouTube's menu, and a second right-click on top of it shows Chrome's menu, where you'll find the option.

## Way 3: Google's Picture-in-Picture extension

If you use it often, Google publishes a small [Picture-in-Picture Extension](https://chromewebstore.google.com/detail/picture-in-picture-extens/hkgfoiooedgoejojocmhlaklaeopbecg) on the Chrome Web Store. Its listing describes it as a way to watch videos in a floating window that stays on top of other windows, adds a keyboard shortcut, **Alt + P** (**Option + P** on macOS), and links to its source code on GitHub. Click its toolbar icon or press the shortcut on a page with a video.

## Automatic picture-in-picture

Chrome can also move a video into a floating window by itself when you switch away from the tab. Google's page lists the conditions:

- It only works on sites whose developers enabled it.
- The first time, Chrome asks: **Allow this time**, **Allow on every visit** or **Don't allow**.
- It is off by default in Incognito mode.

To change your answer later:

1. Open **More**, then **Settings**.
2. Go to **Privacy and security**, then **Site settings**.
3. Under **Permissions**, open **Additional permission settings**, then **Automatic picture-in-picture**.
4. Choose whether sites can enter picture-in-picture automatically.

You can also switch it for a single site from the **Page info** icon on the left of the address bar.

Chrome's developers are also testing a version that works without help from the site. Their [post from March 2026](https://developer.chrome.com/blog/automatic-picture-in-picture-initiated-by-the-browser) turns it on at `chrome://flags/#browser-initiated-automatic-picture-in-picture`. The video needs sound, and no other video may be floating.

## Two videos at the same time

Chrome keeps one floating window. We opened two videos in Chrome 159 on 2 January 2027 to see what happens:

| Second video opened in | First window |
| --- | --- |
| The same page | Closes |
| Another tab | Closes |
| A separate private session | Closes |
| A second Chrome with its own data folder | Stays open |

So an Incognito window, which is often suggested, is not the way. These two are:

- **Split view.** Right-click another tab and choose **New split view with current tab**. Both videos play side by side in one window, and you can still float a third.
- **A second Chrome.** Start it with a separate data folder, and it gets its own floating window. It begins empty, so you sign in to your sites again.

On a Mac, run this in Terminal:

```
open -na "Google Chrome" --args --user-data-dir="$HOME/chrome-second"
```

On Windows, press Windows + R and enter this. We had no Windows computer to try it on.

```
chrome --user-data-dir="%LOCALAPPDATA%\chrome-second"
```

## Picture-in-picture on a Chromebook

Chrome on a Chromebook is the same browser, so the right-click menu from Way 2 works there, and Google's extension from Way 3 installs the same way, shortcut included. The floating window stays on top of other windows, and you can drag it to any corner of the screen.

## When the option is missing

- **Nothing is playing.** The Media control button only appears while a tab is playing sound or video. Press play first.
- **The site blocks it.** Some players turn picture-in-picture off, and Google's page notes that automatic picture-in-picture depends on the site's developer too.
- **Chrome is out of date.** Open **More**, **Help**, **About Google Chrome** to update it.

If video in the floating window stutters or shows a black frame, the cause is usually the same as in a normal tab. Our guide to [hardware acceleration in Chrome](chrome-hardware-acceleration.html) shows how to check it.

## Picture-in-picture and watching together

Picture-in-picture is for watching alone while you do something else. When you watch with friends, the opposite usually works better: keep the film big in its tab and put the conversation next to it. That is how Watchbear is built. The film plays in its own tab on Netflix, YouTube, Vimeo or most standard video players, and the chat, reactions and video call sit in [Chrome's side panel](chrome-side-panel.html) beside it, so nothing covers the picture.
