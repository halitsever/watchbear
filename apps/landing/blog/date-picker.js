// Date idea picker with an invite link. The idea and the time live in the link's #hash, so nothing is stored or sent.
(function () {
  const box = document.getElementById("date-picker");
  if (!box) return;
  const $ = (name) => box.querySelector(`[data-d="${name}"]`);

  // mood: cozy, playful, talk, make. live: both awake at once. min: shortest time it needs. title matches the post's headings.
  const ideas = {
    cook: { title: "Cook the same recipe", mood: "make", min: 90, ready: "The same ingredients in both kitchens", how: "Start the call before you start chopping. Plate up, then compare the results." },
    dinner: { title: "Order each other dinner", mood: "playful", min: 60, ready: "Each other's address and one thing you never eat", how: "Order for each other without saying what is coming. Open the bags on camera." },
    tasting: { title: "A tasting night", mood: "playful", min: 30, ready: "The same three to five snacks, chocolates or teas", how: "Taste in the same order. Write a score before you say it out loud." },
    museum: { title: "Take a museum tour", mood: "make", min: 30, ready: "A computer with screen sharing", how: "One of you opens a tour on Google Arts & Culture and drives. The other picks the next room." },
    read: { title: "Read to each other", mood: "cozy", min: 30, ready: "One short book, a copy each", how: "Read one chapter aloud, then swap at the next one." },
    learn: { title: "Learn something new together", mood: "make", min: 60, ready: "One free video lesson you both like", how: "Follow the lesson at the same time and show each other the result, however bad." },
    playlist: { title: "Swap playlists", mood: "talk", min: 30, ready: "Five songs each, with a reason for every one", how: "Play them in turn and tell the story behind each song." },
    game: { title: "Play an online game", mood: "playful", min: 30, ready: "A browser or phone game for two", how: "Pick a word game or a drawing game that leaves room to talk. Best of three." },
    quiz: { title: "Run a quiz about each other", mood: "talk", min: 30, ready: "Ten questions about yourself, easy to obscure", how: "Ask yours, count the right answers, then swap. The loser plans the next date." },
    coop: { title: "Play a game you both own", mood: "playful", min: 60, ready: "The same co-op game, and a second device for the call", how: "Choose a game where you play on the same side." },
    film: { title: "Watch a film in sync", mood: "cozy", min: 120, ready: "The film on both accounts, and three suggestions each", how: "Each picks one from the other's three. Toss a coin for the winner and keep both players on the same second." },
    series: { title: "Start a series together", mood: "cozy", min: 60, ready: "A series neither of you has seen", how: "Watch one episode, then fix the day for the next one. No watching ahead." },
    trip: { title: "Plan a trip", mood: "talk", min: 60, ready: "A map and an empty shared list", how: "Each adds three places. Agree on one thing to do on the first day." },
    sky: { title: "Watch the same sky", mood: "cozy", min: 15, ready: "A window or a door to go through", how: "Step outside at the same moment and show each other what is up there." },
    nothing: { title: "Do nothing together", mood: "cozy", min: 60, ready: "Whatever you were going to do anyway", how: "Leave the call open while you read, tidy up or work on a hobby." },
    photos: { title: "Five photos of one day", mood: "talk", min: 15, async: true, ready: "A phone", how: "Morning, food, something ugly, something good, the last light. Send all five before you sleep." },
    breakfast: { title: "Breakfast by voice note", mood: "talk", min: 15, async: true, ready: "Coffee and a phone", how: "Record a voice note over breakfast as if the other person sat across from you. They answer over theirs." },
    notes: { title: "The same film, hours apart", mood: "cozy", min: 120, async: true, ready: "One film and a place for notes", how: "Watch it when you can. Write down the time and a comment at every good scene, then swap notes." },
    question: { title: "One question a day", mood: "talk", min: 15, async: true, ready: "Seven questions you do not know the answer to", how: "Take turns asking one a day for a week. Answer before you go to sleep." },
    parcel: { title: "A parcel opened on camera", mood: "playful", min: 30, async: true, ready: "A small box with three things from where you live", how: "Post it with a note for each thing. The other person films the opening and sends it back." },
  };

  const zoneHere = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const niceZone = (zone) => zone.split("/").pop().replace(/_/g, " ");
  const long = { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" };
  let current = "";

  const matches = () => {
    const time = Number($("time").value);
    const mood = $("mood").value;
    const together = $("awake").value === "yes";
    return Object.keys(ideas).filter((id) => {
      const idea = ideas[id];
      return idea.min <= time && (mood === "any" || idea.mood === mood) && Boolean(idea.async) !== together;
    });
  };

  function fill(id) {
    const idea = ideas[id];
    current = id;
    $("title").textContent = idea.title;
    $("ready").textContent = idea.ready;
    $("how").textContent = idea.how;
    $("film").hidden = id !== "film";
  }

  function pick() {
    const all = matches();
    const none = !all.length;
    $("none").hidden = !none;
    $("result").hidden = none;
    if (none) return;
    const others = all.filter((id) => id !== current);
    const from = others.length ? others : all;
    fill(from[Math.floor(Math.random() * from.length)]);
    $("another").hidden = all.length < 2;
    $("plan").hidden = false;
    $("invite").hidden = true;
  }

  function showTheirs() {
    const at = new Date($("at").value);
    const zone = $("zone").value;
    const out = $("theirs");
    out.textContent = "";
    if (!zone || Number.isNaN(at.getTime())) return;
    const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: zone }).format(at));
    const asleep = hour < 7 ? " They are probably asleep." : "";
    out.textContent = `In ${niceZone(zone)} that is ${at.toLocaleString([], { ...long, timeZone: zone })}.${asleep}`;
  }

  function showInvite(id, at, received) {
    fill(id);
    const when = new Date(at * 1000);
    $("eyebrow").textContent = received ? "You are invited to a date" : "Your date";
    $("choose").hidden = true;
    $("result").hidden = false;
    $("another").hidden = true;
    $("plan").hidden = true;
    $("invite").hidden = false;
    $("when").textContent = `${when.toLocaleString([], long)} on your clock (${niceZone(zoneHere)}).`;
    $("link").value = location.href;
    $("copied").textContent = received ? "" : "Whoever opens the link sees this date in their own local time.";
  }

  function readHash() {
    const params = new URLSearchParams(location.hash.slice(1));
    const id = params.get("date");
    const at = Number(params.get("at"));
    const year = 366 * 86400;
    if (!Object.hasOwn(ideas, id || "") || !Number.isInteger(at) || Math.abs(at - Date.now() / 1000) > year) return false;
    showInvite(id, at, true);
    return true;
  }

  $("choose").addEventListener("submit", (e) => {
    e.preventDefault();
    pick();
  });
  $("another").addEventListener("click", pick);
  $("at").addEventListener("input", showTheirs);
  $("zone").addEventListener("change", showTheirs);

  $("plan").addEventListener("submit", (e) => {
    e.preventDefault();
    const at = new Date($("at").value).getTime();
    const ok = at > Date.now() && at < Date.now() + 365 * 86400000;
    $("error").textContent = ok ? "" : "Pick a date and time within the next year.";
    if (!ok) return;
    const seconds = Math.floor(at / 1000);
    history.replaceState(null, "", `#date=${current}&at=${seconds}`);
    showInvite(current, seconds, false);
  });

  $("copy").addEventListener("click", async () => {
    const link = $("link");
    try {
      await navigator.clipboard.writeText(link.value);
      $("copied").textContent = "Link copied. Send it to your date.";
    } catch {
      link.select();
      $("copied").textContent = "Copy the selected link and send it to your date.";
    }
  });

  $("calendar").addEventListener("click", () => {
    const at = Number(new URLSearchParams(location.hash.slice(1)).get("at"));
    const stamp = (seconds) => new Date(seconds * 1000).toISOString().replace(/[-:]|\.\d{3}/g, "");
    const text = (value) => value.replace(/[\\;,]/g, "\\$&");
    const idea = ideas[current];
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Watchbear//Date picker//EN",
      "BEGIN:VEVENT",
      `UID:${current}-${at}@watchbear.net`,
      `DTSTAMP:${stamp(Math.floor(Date.now() / 1000))}`,
      `DTSTART:${stamp(at)}`,
      `DTEND:${stamp(at + idea.min * 60)}`,
      `SUMMARY:${text(`Date: ${idea.title}`)}`,
      `DESCRIPTION:${text(`Have ready: ${idea.ready}. ${idea.how}`)}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ];
    const url = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "date.ics";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  $("again").addEventListener("click", () => {
    history.replaceState(null, "", location.pathname + location.search);
    $("choose").hidden = false;
    $("eyebrow").textContent = "How about";
    pick();
  });

  const zones = Intl.supportedValuesOf ? Intl.supportedValuesOf("timeZone") : [];
  for (const zone of zones) $("zone").add(new Option(zone.replace(/_/g, " "), zone));
  $("zone-row").hidden = !zones.length;

  const evening = new Date();
  evening.setDate(evening.getDate() + 1);
  evening.setHours(20, 0, 0, 0);
  $("at").value = new Date(evening.getTime() - evening.getTimezoneOffset() * 60000).toISOString().slice(0, 16);

  window.addEventListener("hashchange", readHash);
  box.hidden = false;
  if (readHash()) {
    // Someone opened an invite: jump straight to it, and again once late layout has settled.
    const jump = () => box.scrollIntoView({ block: "center", behavior: "instant" });
    history.scrollRestoration = "manual";
    jump();
    window.addEventListener("load", jump, { once: true });
  }
})();
