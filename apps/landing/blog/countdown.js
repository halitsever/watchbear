// Shared movie countdown. The start time lives in the link's #hash, so nothing is stored or sent.
(function () {
  const box = document.getElementById("movie-countdown");
  if (!box) return;
  const $ = (name) => box.querySelector(`[data-c="${name}"]`);
  const setup = $("setup");
  const run = $("run");
  const beepBox = $("beep");
  let start = 0;
  let from = 0;
  let clockOffset = 0;
  let lastBeep = null;
  let audio = null;
  let timer = 0;

  const now = () => Date.now() + clockOffset;
  const pad = (n) => String(n).padStart(2, "0");
  const clock = (sec) => `${Math.floor(sec / 3600)}:${pad(Math.floor(sec / 60) % 60)}:${pad(sec % 60)}`;

  /** Reads 52:10, 1:02:30 or a plain number of minutes. Returns null for anything else. */
  function parsePosition(text) {
    const value = text.trim();
    if (!value) return 0;
    if (!/^\d{1,3}(:[0-5]?\d){0,2}$/.test(value)) return null;
    const parts = value.split(":").map(Number);
    if (parts.length === 1) return parts[0] * 60;
    return parts.reduce((total, part) => total * 60 + part, 0);
  }

  /** The Date header only has whole seconds, so small differences are left alone. */
  async function checkClock() {
    try {
      const sent = Date.now();
      const res = await fetch(`../robots.txt?t=${sent}`, { method: "HEAD", cache: "no-store" });
      const got = Date.now();
      const server = Date.parse(res.headers.get("date"));
      if (!server || got - sent > 3000) return;
      const offset = server + 500 - (sent + got) / 2;
      if (Math.abs(offset) < 2000) return;
      clockOffset = offset;
      $("clock").textContent = `This device's clock is about ${Math.round(Math.abs(offset) / 1000)} seconds ${offset > 0 ? "slow" : "fast"}. The countdown corrects for that.`;
      tick();
    } catch {
      // Offline or blocked: the device clock is good enough.
    }
  }

  function beep(high) {
    if (!audio) return;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.frequency.value = high ? 880 : 440;
    gain.gain.setValueAtTime(0.2, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.3);
    osc.connect(gain).connect(audio.destination);
    osc.start();
    osc.stop(audio.currentTime + 0.3);
  }

  function tick() {
    if (!start) return;
    const left = Math.ceil((start - now()) / 1000);
    const big = $("big");
    const label = $("label");
    if (left > 0) {
      label.textContent = from ? `Both go to ${clock(from)} and pause. Press play in` : "Open the film and pause at the very start. Press play in";
      big.textContent = left > 10 ? clock(left) : String(left);
      if (left <= 3 && lastBeep !== left) beep(false);
    } else {
      const gone = Math.floor((now() - start) / 1000);
      const playing = gone < 5;
      label.textContent = playing ? "Now" : "If you both pressed play on zero, the film is at";
      big.textContent = playing ? "Press play" : clock(from + gone);
      if (lastBeep !== null && lastBeep > 0) beep(true);
    }
    big.classList.toggle("go", left <= 10 && left > -5);
    lastBeep = left;
  }

  function show(startAt, position) {
    start = startAt;
    from = position;
    lastBeep = null;
    setup.hidden = true;
    run.hidden = false;
    const when = new Date(start);
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    $("when").textContent = `Starts ${when.toLocaleString([], { weekday: "long", hour: "2-digit", minute: "2-digit", second: "2-digit" })} on your clock${zone ? ` (${zone.replace(/_/g, " ")})` : ""}.`;
    $("link").value = location.href;
    $("copied").textContent = "";
    clearInterval(timer);
    timer = setInterval(tick, 100);
    tick();
  }

  function reset(position) {
    clearInterval(timer);
    start = 0;
    history.replaceState(null, "", location.pathname + location.search);
    run.hidden = true;
    setup.hidden = false;
    $("from").value = position ? clock(position) : "";
  }

  function readHash() {
    const params = new URLSearchParams(location.hash.slice(1));
    const at = Number(params.get("start"));
    const position = Number(params.get("from") || 0);
    const week = 7 * 86400;
    const valid = Number.isInteger(at) && Math.abs(at - Date.now() / 1000) < 30 * week && Number.isInteger(position) && position >= 0 && position < 86400;
    if (!valid) return false;
    show(at * 1000, position);
    return true;
  }

  $("when-choice").addEventListener("change", (e) => {
    $("time-row").hidden = e.target.value !== "time";
  });

  setup.addEventListener("submit", (e) => {
    e.preventDefault();
    const error = $("error");
    error.textContent = "";
    const position = parsePosition($("from").value);
    if (position === null) {
      error.textContent = "Write the film position like 52:10 or 1:02:30.";
      return;
    }
    const choice = $("when-choice").value;
    let at = now() + Number(choice) * 60000;
    if (choice === "time") {
      at = new Date($("time").value).getTime();
      if (!(at > now())) {
        error.textContent = "Pick a time that has not passed yet.";
        return;
      }
    }
    at = Math.ceil(at / 1000);
    history.replaceState(null, "", `#start=${at}${position ? `&from=${position}` : ""}`);
    show(at * 1000, position);
  });

  $("copy").addEventListener("click", async () => {
    const link = $("link");
    try {
      await navigator.clipboard.writeText(link.value);
      $("copied").textContent = "Link copied. Send it in your chat.";
    } catch {
      link.select();
      $("copied").textContent = "Copy the selected link and send it in your chat.";
    }
  });

  beepBox.addEventListener("change", () => {
    if (!beepBox.checked) {
      audio = null;
      return;
    }
    audio = new AudioContext();
    beep(false);
  });

  $("again").addEventListener("click", () => {
    const gone = start && now() > start ? Math.floor((now() - start) / 1000) : 0;
    reset(gone ? from + gone : from);
  });

  window.addEventListener("hashchange", readHash);
  box.hidden = false;
  if (readHash()) {
    // Someone opened a shared link: jump straight to it, and again once late layout has settled.
    const jump = () => box.scrollIntoView({ block: "center", behavior: "instant" });
    history.scrollRestoration = "manual";
    jump();
    window.addEventListener("load", jump, { once: true });
  }
  checkClock();
})();
