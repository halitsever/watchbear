// Tells where Discord's Watch Together stops. Limits follow Discord's Watch Together FAQ.
(function () {
  const box = document.getElementById("discord-watch-time");
  if (!box) return;
  const $ = (name) => box.querySelector(`[data-t="${name}"]`);
  const PAUSE = 10; // minutes of cool-down

  const clock = (start, minutes) => {
    const at = (start + minutes) % 1440;
    return `${String(Math.floor(at / 60)).padStart(2, "0")}:${String(at % 60).padStart(2, "0")}`;
  };

  /** The moments of the evening, as [minutes after the start, what happens]. */
  function plan(total, limit) {
    const moments = [];
    let now = 0;
    let left = total;
    for (; left > limit; left -= limit) {
      now += limit;
      moments.push([now, "Playback stops. Take a 10 minute break."]);
      now += PAUSE;
      moments.push([now, "Go on watching."]);
    }
    return { moments, end: now + left };
  }

  function show() {
    const total = Number($("hours").value) * 60 + Number($("minutes").value);
    const [h, m] = $("start").value.split(":").map(Number);
    const ok = Number.isInteger(total) && total > 0 && total <= 1440 && Number.isInteger(h) && Number.isInteger(m);
    $("error").textContent = ok ? "" : "Enter a length of up to 24 hours and a start time.";
    $("out").hidden = !ok;
    if (!ok) return;
    const limit = $("who").value === "group" ? 180 : 30;
    const start = h * 60 + m;
    const { moments, end } = plan(total, limit);
    const breaks = moments.length / 2;
    $("result").textContent = breaks ? `Plan ${breaks === 1 ? "one break" : `${breaks} breaks`}. You finish at ${clock(start, end)}.` : `It fits. You finish at ${clock(start, end)}.`;
    $("why").textContent = limit === 180 ? "In a group, each person can watch for 180 minutes at a time." : "Alone, you can watch for 30 minutes at a time. With a friend in the call it is 180.";
    $("steps").replaceChildren(
      ...moments.slice(0, 8).map(([at, text]) => {
        const li = document.createElement("li");
        li.textContent = `${clock(start, at)} ${text}`;
        return li;
      }),
    );
    $("more").textContent = breaks > 4 ? `And so on, ${breaks} breaks in all.` : "";
  }

  box.querySelector("form").addEventListener("submit", (e) => e.preventDefault());
  box.addEventListener("input", show);
  box.hidden = false;
  show();
})();
