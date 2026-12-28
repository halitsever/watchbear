// Anime season planner. The whole plan lives in the link's #hash, so nothing is stored or sent.
(function () {
  const box = document.getElementById("anime-plan");
  if (!box) return;
  const $ = (name) => box.querySelector(`[data-a="${name}"]`);

  const DAY = 86400000;
  const SHOWN = 8;
  const OPENING_AND_ENDING = 3; // minutes
  const zoneHere = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const long = { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" };
  const short = { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" };
  const days = [...box.querySelectorAll('[name="day"]')];
  let plan = null;

  /** The moment a wall clock in `zone` shows this UTC-encoded date and time. */
  function moment(wall, zone) {
    const shown = (at) => {
      const p = {};
      const format = new Intl.DateTimeFormat("en-GB", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" });
      for (const { type, value } of format.formatToParts(at)) p[type] = Number(value);
      return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
    };
    const guess = wall - (shown(wall) - wall);
    return guess - (shown(guess) - wall);
  }

  /** One entry per night. Days are counted on the host's calendar, so a clock change doesn't move the start. */
  function nights(p) {
    const list = [];
    for (let wall = Date.parse(`${p.from}:00Z`), next = 1; next <= p.episodes; wall += DAY) {
      if (!p.days.includes(new Date(wall).getUTCDay())) continue;
      const last = Math.min(next + p.per - 1, p.episodes);
      list.push({ at: moment(wall, p.zone), first: next, last, minutes: (last - next + 1) * p.minutes });
      next = last + 1;
    }
    return list;
  }

  const span = (minutes) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return [h && `${h} h`, (m || !h) && `${m} min`].filter(Boolean).join(" ");
  };
  const episodes = (night) => (night.first === night.last ? `Episode ${night.first}` : `Episodes ${night.first} to ${night.last}`);

  function problem(p) {
    const whole = (n, max) => Number.isInteger(n) && n >= 1 && n <= max;
    if (!whole(p.episodes, 2000)) return "Enter how many episodes the show has, up to 2000.";
    if (!whole(p.length, 180)) return "Enter the length of one episode in minutes, up to 180.";
    if (!whole(p.per, 50)) return "Enter how many episodes you watch in one night, up to 50.";
    if (!p.days.length) return "Choose at least one day of the week.";
    if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(p.from) || Number.isNaN(Date.parse(`${p.from}:00Z`))) return "Choose the date and time of the first night.";
    try {
      new Intl.DateTimeFormat("en", { timeZone: p.zone });
    } catch {
      return "This link has an unknown time zone.";
    }
    return "";
  }

  const fromForm = () => ({
    name: $("name").value.trim().slice(0, 60),
    episodes: Number($("episodes").value),
    length: Number($("length").value),
    per: Number($("per").value),
    days: days.filter((d) => d.checked).map((d) => Number(d.value)),
    from: $("from").value,
    skip: $("skip").checked,
    zone: zoneHere,
  });

  function fromHash() {
    const q = new URLSearchParams(location.hash.slice(1));
    if (!q.has("anime")) return null;
    return {
      name: (q.get("name") ?? "").slice(0, 60),
      episodes: Number(q.get("anime")),
      length: Number(q.get("len")),
      per: Number(q.get("per")),
      days: (q.get("days") ?? "").split("").map(Number),
      from: q.get("from") ?? "",
      skip: q.get("skip") === "1",
      zone: q.get("zone") ?? "",
    };
  }

  const toHash = (p) =>
    "#" + new URLSearchParams({ anime: p.episodes, len: p.length, per: p.per, days: p.days.join(""), from: p.from, zone: p.zone, ...(p.skip && { skip: 1 }), ...(p.name && { name: p.name }) });

  function show(p, received) {
    p.minutes = p.skip ? Math.max(1, p.length - OPENING_AND_ENDING) : p.length;
    const list = nights(p);
    const last = list[list.length - 1];
    plan = { ...p, list };
    $("eyebrow").textContent = `${received ? "You are invited to watch" : "Your plan for"} ${p.name || "a show together"}`;
    $("end").textContent = `Done on ${new Date(last.at).toLocaleDateString([], { day: "numeric", month: "long", year: "numeric" })}`;
    $("sum").textContent = `${list.length} ${list.length === 1 ? "night" : "nights"}, ${span(list[0].minutes)} each time, ${span(p.episodes * p.minutes)} in total.`;
    $("nights").replaceChildren(
      ...list.slice(0, SHOWN).map((night) => {
        const li = document.createElement("li");
        const when = document.createElement("strong");
        when.textContent = new Date(night.at).toLocaleString([], short);
        li.append(when, ` ${episodes(night)}`);
        return li;
      }),
    );
    $("more").textContent = list.length > SHOWN ? `and ${list.length - SHOWN} more, until ${new Date(last.at).toLocaleString([], long)}.` : "";
    $("clock").textContent = `Times are on your clock (${zoneHere.split("/").pop().replace(/_/g, " ")}).`;
    $("link").value = location.href;
    $("copied").textContent = received ? "" : "Friends who open the link see these nights in their own local time.";
    $("result").hidden = false;
  }

  function make(e) {
    e.preventDefault();
    const p = fromForm();
    const error = problem(p);
    $("error").textContent = error;
    $("result").hidden = Boolean(error);
    if (error) return;
    history.replaceState(null, "", toHash(p));
    show(p, false);
  }

  function open() {
    const p = fromHash();
    if (!p) return false;
    p.days = p.days.filter((d) => Number.isInteger(d) && d >= 0 && d <= 6);
    const error = problem(p);
    $("error").textContent = error && `The link is incomplete. ${error}`;
    $("result").hidden = Boolean(error);
    if (error) return true;
    for (const key of ["name", "episodes", "length", "per", "from"]) $(key).value = p[key];
    $("skip").checked = p.skip;
    for (const d of days) d.checked = p.days.includes(Number(d.value));
    show(p, true);
    return true;
  }

  $("form").addEventListener("submit", make);

  $("copy").addEventListener("click", async () => {
    const link = $("link");
    try {
      await navigator.clipboard.writeText(link.value);
      $("copied").textContent = "Link copied. Send it to your friends.";
    } catch {
      link.select();
      $("copied").textContent = "Copy the selected link and send it to your friends.";
    }
  });

  $("calendar").addEventListener("click", () => {
    const stamp = (at) => new Date(at).toISOString().replace(/[-:]|\.\d{3}/g, "");
    const text = (value) => value.replace(/[\\;,]/g, "\\$&");
    const events = plan.list.flatMap((night) => [
      "BEGIN:VEVENT",
      `UID:anime-${night.at}-${night.first}@watchbear.net`,
      `DTSTAMP:${stamp(Date.now())}`,
      `DTSTART:${stamp(night.at)}`,
      `DTEND:${stamp(night.at + night.minutes * 60000)}`,
      `SUMMARY:${text(`${plan.name || "Anime night"}: ${episodes(night)}`)}`,
      "END:VEVENT",
    ]);
    const file = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Watchbear//Anime planner//EN", ...events, "END:VCALENDAR"].join("\r\n");
    const url = URL.createObjectURL(new Blob([file], { type: "text/calendar" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "anime-nights.ics";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  // First suggestion: the coming Friday at 20:00.
  const friday = new Date();
  friday.setDate(friday.getDate() + ((12 - friday.getDay()) % 7 || 7));
  friday.setHours(20, 0, 0, 0);
  $("from").value = new Date(friday.getTime() - friday.getTimezoneOffset() * 60000).toISOString().slice(0, 16);

  window.addEventListener("hashchange", open);
  box.hidden = false;
  if (open()) {
    const jump = () => box.scrollIntoView({ block: "center", behavior: "instant" });
    history.scrollRestoration = "manual";
    jump();
    window.addEventListener("load", jump, { once: true });
  }
})();
