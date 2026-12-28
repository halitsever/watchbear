---
title: "Watch anime together online: stay in sync and plan the season"
seoTitle: "Watch Anime Together Online: Sync, Subs and a Season Planner"
description: Watch anime together online with friends. Plan the season and send the dates as a link, then keep every episode in sync, with subs or dub per person.
dek: Anime nights have their own problems. Episodes are short, so you switch often, people want different audio, and somebody always wants to skip the opening. Here is a setup that handles all of it.
excerpt: A season planner to send as a link, where it works, keeping episodes in sync, and subs and dubs per person.
date: 2026-11-28
updated: 2026-12-28
image: watch-anime-together.jpg
imageAlt: A woman wrapped in a blanket on a bed, chin in her hands, watching something on a laptop
photo:
  author: Ron Lach
  url: https://www.pexels.com/photo/portrait-of-woman-with-hands-on-chin-watching-movie-on-laptop-9985661/
cta:
  title: Start an anime night
  text: Add the free extension, open the first episode, and send the link. The whole room moves to the next episode together.
related:
  - discord-watch-party
  - how-to-watch-movies-together-online
faq:
  - q: How can I watch anime together with friends online?
    a: Everyone opens the same episode in their own browser, and a watch party extension keeps the players in sync. In Watchbear, start a party on the episode, send the invite link, and set Follow the host's video to Auto so the room moves to the next episode together.
  - q: Can you watch Crunchyroll together?
    a: Teleparty supports Crunchyroll with its Premium plan, according to its support page. Watchbear has no dedicated Crunchyroll handling. It looks for the main video on the page as it does on any site, and copy-protected players behave differently from site to site, so try it with one friend before a group night.
  - q: Can we watch the same anime with different subtitles or a dub?
    a: Yes. A sync extension only shares the playback position, so audio and subtitle choices stay in each person's own player. One friend can watch subbed and another dubbed, as long as the episode lengths match on that service.
  - q: How long does it take to watch 24 episodes of anime?
    a: At 24 minutes an episode, 24 episodes take 9 hours 36 minutes. If you skip the opening and the ending, about 3 minutes per episode, it is 8 hours 24 minutes. At three episodes a night that is eight nights.
  - q: Can you watch anime together on Discord?
    a: Discord's Watch Together activity plays YouTube videos only, so it works for anime on official YouTube channels. For anime on Netflix or other streaming sites, keep the Discord voice channel and sync the episode itself with an extension.
  - q: Is it free to watch anime together with Watchbear?
    a: Watchbear is free, including voice and video chat. Everyone still needs access to the anime itself, either a free official upload or their own subscription to the service it's on.
---

Watching anime with friends online has a rhythm of its own. Episodes run around twenty-odd minutes, so a night means switching episodes several times. One friend wants subtitles, another wants the dub. Someone wants to sing along to the opening and someone else wants to skip it. And the best moments are the ones you want to react to at the exact same second.

Below you can plan the nights first, then set up a room that keeps everyone on the same frame for the whole season.

## Plan the season

A group rarely fails at pressing play. It fails at finding eight free evenings. Enter the number of episodes and the days that suit you. You get every night with its episodes and the date you finish, and a link that shows your friends the same nights in their own time zone. There is no account, and the plan is stored only in the link.

<div id="anime-plan" class="countdown date-picker anime-plan" hidden>
<form data-a="form" novalidate>
<label>Name of the show <span>Optional</span>
<input type="text" data-a="name" maxlength="60" autocomplete="off" /></label>
<div class="row">
<label>Episodes
<input type="number" data-a="episodes" min="1" max="2000" value="24" inputmode="numeric" /></label>
<label>Minutes each
<input type="number" data-a="length" min="1" max="180" value="24" inputmode="numeric" /></label>
<label>Episodes a night
<input type="number" data-a="per" min="1" max="50" value="3" inputmode="numeric" /></label>
</div>
<fieldset>
<legend>Which days?</legend>
<div class="days">
<label><input type="checkbox" name="day" value="1" />Mon</label>
<label><input type="checkbox" name="day" value="2" />Tue</label>
<label><input type="checkbox" name="day" value="3" />Wed</label>
<label><input type="checkbox" name="day" value="4" />Thu</label>
<label><input type="checkbox" name="day" value="5" checked />Fri</label>
<label><input type="checkbox" name="day" value="6" checked />Sat</label>
<label><input type="checkbox" name="day" value="0" />Sun</label>
</div>
</fieldset>
<label>First night, on your clock
<input type="datetime-local" data-a="from" /></label>
<label class="check"><input type="checkbox" data-a="skip" />We skip the opening and ending</label>
<p class="error" data-a="error" role="alert"></p>
<button type="submit">Plan our nights</button>
</form>
<div class="result" data-a="result" aria-live="polite" hidden>
<p class="note" data-a="eyebrow"></p>
<p class="idea" data-a="end"></p>
<p data-a="sum"></p>
<ul data-a="nights"></ul>
<p class="note" data-a="more"></p>
<p class="note" data-a="clock"></p>
<div class="share">
<input type="text" readonly data-a="link" aria-label="Link to the plan" />
<button type="button" data-a="copy">Copy link</button>
</div>
<p class="note" data-a="copied" role="status"></p>
<div class="actions"><button type="button" class="quiet" data-a="calendar">Add all nights to my calendar</button></div>
</div>
</div>
<script src="anime-plan.js" defer></script>

For a rough idea, these are the totals at 24 minutes an episode. Skipping the opening and ending saves about 3 minutes each time.

| Episodes | Everything | Without opening and ending | Nights at 3 episodes |
| --- | --- | --- | --- |
| 12 | 4 h 48 min | 4 h 12 min | 4 |
| 24 | 9 h 36 min | 8 h 24 min | 8 |
| 50 | 20 h | 17 h 30 min | 17 |
| 100 | 40 h | 35 h | 34 |

## Where you can watch anime together

A watch party extension doesn't send video to anyone. Each person plays the episode from wherever it's published, and the extension keeps those players in step. So the first question is where the show is, and whether everyone can open it there.

### Netflix

Netflix carries a lot of anime, and Watchbear has dedicated handling for Netflix's player, so skips and episode changes land on the right second. Everyone needs their own Netflix account, and the catalog differs by country, so check the show is there for everyone before the night.

### YouTube

Some anime distributors publish episodes on official YouTube channels, often limited to certain regions. Watchbear works on YouTube directly, and so does Discord's Watch Together activity if your group lives in a Discord server. If a video is blocked in one friend's country, nothing in the room can change that, so check the link with everyone first.

### Crunchyroll and other streaming services

Watchbear finds the main video on any page with a standard player, but it has no dedicated handling for Crunchyroll or other subscription services besides Netflix. Copy-protected players behave differently from site to site, so try it with one friend before you plan a group night around it.

For comparison, Teleparty lists Crunchyroll as a Premium service on its [support page](https://www.teleparty.com/support), at $6.59 a month or $3.99 a month billed yearly.

## How to set up an anime watch party

### 1. Install Watchbear

Everyone adds [Watchbear](https://chromewebstore.google.com/detail/watchbear-watch-party-wat/ldegfikaldilbcpgmiopdnnhpkpcnepn) to Chrome on a computer and signs in with Google. Phones and tablets can't join.

### 2. Open the first episode and start a party

The host opens the episode, clicks the bear and chooses **Start a party with this video**. The room opens in Chrome's side panel next to the player.

### 3. Send the invite link

Paste the invite link in your group chat or Discord channel, or read out the room code. Friends who open the link land on the same episode inside the room.

### 4. Turn on Follow the host's video

This is the setting that matters most for anime. In the side panel, set **Follow the host's video** to Auto. When the host moves to the next episode, everyone's tab moves with them. Without it, every episode change means sending a new link.

### 5. Press play

Anyone in the room can pause or skip, and every player follows.

## Subs, dubs and the opening song

### Subtitles and audio are per person

Because each person plays the episode in their own player, audio and subtitle choices stay with them. One friend can watch with Japanese audio and English subtitles while another watches the dub. Only the position in the episode is shared. Before you rely on it, check that the subbed and dubbed versions are the same length on that service. If one has a different cut, the players will match on time but not on scene.

### Agree on openings and endings

A skip from anyone moves the whole room. That is what keeps you in sync, but it also means one impatient friend can skip the opening for everybody. Agree before episode one: skip, or sing along. Many groups watch the opening on the first episode of a session and skip it after that.

## Reacting without spoiling

The side panel has text chat and emoji reactions beside the episode, never over the subtitles. Reactions are the fast option for the moments where typing is too slow.

For bigger groups, voice and video chat are built in and free, so the side panel replaces a separate video calling app: up to 8 people on camera and microphone at once, in a room of up to 50. Cameras start off every time you join. If you're on voice, wear headphones, or your microphone will send the episode's audio back to everyone.

Two rules keep a long-running show fun:

- **Nobody watches ahead.** If someone has already seen the season, they can stay, but they don't react before the twist lands.
- **Keep theories in the chat, not on the mic.** Talking over dialogue is fine in a comedy and painful in a mystery.

## Picking up next week

A season takes several nights. Watchbear remembers the last thing you watched with a friend and where you stopped. The next time you open the popup, **Pick up where you left off** starts a new party at that spot with one tap and gives you a link to send. The position is stored only in your own browser.

If your group meets on Discord, our post on [Discord watch parties](discord-watch-party.html) covers how to keep the voice channel while the episodes play in sync.

Long distance? The same setup works across time zones. Our guide to [watching movies together long distance](how-to-watch-movies-together-long-distance.html) covers picking a start time that suits both sides.

## When something goes wrong

### One person drifts a few seconds behind

Skip back a few seconds. Every player follows, so you all land on the same frame. If it keeps happening, that person can reload the page and open the invite link again.

### The next episode didn't follow

Check that Follow the host's video is set to Auto for that person. If they ended up on a different episode anyway, they can open the invite link again to rejoin the host's video.

### The episode is blocked for one friend

That is a regional restriction or a subscription difference. Pick an episode or a service that everyone can open.
