---
title: How to allow camera and microphone access in Chrome
seoTitle: "How to Allow Camera and Mic Access on Chrome: PC, Android, iPhone"
description: Allow camera and microphone access on Chrome for one site or all, on a computer, Android or iPhone. Undo a block and fix the system setting that overrides it.
dek: Clicked Don't allow by mistake, or your camera works everywhere except in Chrome? There are three layers that can block it, and Chrome only controls two of them. Here they are in the order to check.
excerpt: The permission prompt, Chrome's site settings and your computer's own privacy setting, in the order to check them, plus picking the right camera and mic.
date: 2026-11-28
updated: 2026-12-08
image: allow-camera-microphone-chrome.jpg
imageAlt: A man on a video call on a laptop, gesturing toward the people on his screen
photo:
  author: Diva Plavalaguna
  url: https://www.pexels.com/photo/man-on-a-video-call-6937837/
cta:
  title: Cameras on, film in sync
  text: Watchbear puts a free video call next to the film in Chrome's side panel. Add the extension and start a room.
related:
  - how-to-host-a-watch-party-online
  - chrome-side-panel
faq:
  - q: How do I allow camera access on Chrome?
    a: When a site asks, choose Allow while visiting the site or Allow this time. If you blocked it earlier, go to Settings, Privacy and security, Site settings, Camera, find the site under Not allowed to use your camera and change it to Allow.
  - q: How do I allow microphone access on Chrome?
    a: The same way as the camera, under Settings, Privacy and security, Site settings, Microphone. You can also click the icon to the left of the address bar on the site and switch Microphone on there.
  - q: Why does Chrome not ask for camera permission?
    a: Either you already answered for that site, so Chrome remembers it, or your computer's privacy settings block Chrome from the camera. Check the site in Chrome's site settings first, then the camera setting in Windows or macOS.
  - q: How do I unblock the camera on Chrome?
    a: Open chrome://settings/content/camera, find the site under Not allowed to use your camera and change it to Allow, or delete the entry so the site asks again. Reload the page afterwards. The microphone has its own page at chrome://settings/content/microphone.
  - q: Why is the camera disabled for Chrome?
    a: Either your computer's privacy settings block Chrome from the camera, or Chrome is managed by a workplace or school and the administrator set the camera policy. In the first case turn Chrome on under Camera in Windows or macOS privacy settings. In the second only the administrator can change it.
  - q: How do I allow camera access on Chrome on Android or iPhone?
    a: On Android, tap More, Settings, Site settings, Camera, and change the site under Blocked to Allow. On iPhone and iPad, turn on Camera for Chrome in the Settings app first, then answer the prompt on the site.
  - q: How do I choose which camera or microphone Chrome uses?
    a: In Settings, Privacy and security, Site settings, open Camera or Microphone and pick the device from the drop-down at the top. Many video call sites also let you switch devices inside the call.
  - q: Can a site record me after I allow the camera?
    a: Google's help page says an allowed site can start recording while you are on it, but not while you are in a different tab or another app. Remove the permission in site settings when you no longer use the site.
---

Video calls, voice chat, online meetings and watch parties with cameras all need two permissions from Chrome: the camera and the microphone. Most of the time Chrome asks once and you click Allow. When it doesn't work, the cause is almost always one of three things:

1. You told Chrome **not to allow** it for that site, and Chrome remembered.
2. Chrome's **default** for all sites is set to block.
3. Your computer's own **privacy setting** blocks Chrome from the camera or microphone, so nothing in Chrome can fix it.

**Quick answer:** on a computer, paste `chrome://settings/content/camera` into the address bar (or `chrome://settings/content/microphone` for the mic), find the site under **Not allowed to use your camera** and change it to **Allow**. Then reload the site. If the camera is allowed and still shows nothing, the block is in your computer's settings ([step 5](#5-allow-chrome-in-your-computers-settings)).

The steps below follow the order above. They come from Google's help page on [using your camera and microphone in Chrome](https://support.google.com/chrome/answer/2693767), checked on 8 December 2026. Steps 1 to 5 are for Chrome on a computer; [Android](#on-an-android-phone-or-tablet) and [iPhone and iPad](#on-an-iphone-or-ipad) have their own sections below.

## 1. Answer the prompt

The first time a site wants your camera or microphone, Chrome shows a prompt under the address bar with three choices:

- **Allow while visiting the site**: the site can use it every time you are on it.
- **Allow this time**: only for this visit.
- **Never allow**: blocked until you change it.

Google's page adds a detail worth knowing: an allowed site can start recording while you are on that site, but it can't start recording if you are in a different tab or another app.

## 2. Undo a block for one site

If you picked Never allow, or closed the prompt, Chrome won't ask again. Change it yourself:

1. Click **More** (three dots, top right), then **Settings**.
2. Open **Privacy and security**, then **Site settings**. Pasting `chrome://settings/content/camera` into the address bar skips these first two steps.
3. Under **Permissions**, choose **Camera** or **Microphone**.
4. Find the site under **Not allowed to use your camera** (or microphone), select it and change the permission to **Allow**. To make the site ask again instead, select **Delete** next to it.

There is a quicker route while you are on the site: click the icon to the left of the address bar and switch Camera or Microphone on in the panel that opens. Reload the page afterwards.

## 3. Check the default for all sites

On the same Camera and Microphone pages, the top option is the default for sites you haven't decided on yet. If it is set so sites aren't allowed to use the camera, no site will even ask. Set it to let sites ask, and decide per site from then on.

If these options are greyed out, Chrome is managed by your workplace or school. Google's page notes that in that case only the administrator can change camera and microphone settings.

## 4. Pick the right camera and microphone

Laptops with a headset, a USB microphone or a second camera often pick the wrong one. On the Camera and Microphone pages in Site settings, open the drop-down at the top and choose the device Chrome should use by default. Many call sites, including the one you are trying to use, also have their own device menu inside the call.

## 5. Allow Chrome in your computer's settings

If Chrome shows the permission as allowed and the camera still shows nothing, the block is outside Chrome. Google's page says Chrome may show a dialog with an **Open settings** button when this happens. The setting names differ by system:

- **Windows 11:** Settings, Privacy & security, Camera (and Microphone). Make sure camera access is on and that desktop apps are allowed to use it.
- **macOS:** System Settings, Privacy & Security, Camera (and Microphone). Turn on Google Chrome in the list.

macOS may ask you to quit Chrome for the change to take effect. Do that, or restart Chrome yourself.

## On an Android phone or tablet

Chrome for Android uses the same prompt: **Allow while visiting the site**, **Allow this time** or **Never allow**. To undo a block:

1. Open Chrome and tap **More** (three dots, right of the address bar), then **Settings**.
2. Tap **Site settings**, then **Camera** or **Microphone**.
3. Make sure **Sites can ask for your camera** (or microphone) is selected, not **Don't allow sites to use your camera**.
4. If the site is listed under **Blocked**, tap it and choose **Allow**.

If Chrome itself has no access to the camera or microphone, Google's page points to Android's app permissions: allow both for Chrome in the phone's Settings app.

## On an iPhone or iPad

On iOS the system decides first. If Chrome has no camera access in the Settings app, Google notes that sites may not even show the prompt.

1. Open the **Settings** app, tap **Apps**, then **Chrome**, and turn on **Camera** and **Microphone**.
2. Go back to Chrome, open the site and answer the prompt with **Allow while visiting the site** or **Allow this time**.
3. To change your answer later, tap the camera or microphone icon on the left of the address bar and switch the permission on or off. The icon only appears once you have answered for that site.

## Camera not working on Chrome?

If the permission is allowed everywhere and the picture is still black or frozen, Google's troubleshooting steps, shortened:

- **Not muted?** Check the mute switch on a headset cable and the mute button inside the call.
- **Another app holding the camera?** Close other call apps and any other tab with a call open. On many computers only one app can use the camera at a time.
- **Leave and rejoin** the call, then restart Chrome, then restart the computer.
- **Ask the maker.** If the device still fails in every app, the camera or microphone manufacturer is the next stop.

## Camera and microphone in a watch party

Watchbear's video chat runs in Chrome's side panel next to the film, for up to 8 people at once in a room of up to 50, and it uses the same Chrome permissions as any site. Two things are specific to it:

- **Your camera starts off** every time you join a room. Nobody sees you until you switch it on.
- **If you blocked the prompt**, allow the camera and microphone in Chrome's site settings as described above, then switch them on again in the panel.

The calls go peer to peer between the people in the room and are not recorded or stored. For setting up the whole night, see [how to host an online watch party](how-to-host-a-watch-party-online.html), and for where the panel lives, [how to use the Chrome side panel](chrome-side-panel.html).
