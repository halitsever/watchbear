// Chooser for the Netflix post. Netflix plan rules follow help.netflix.com, Teleparty's follow teleparty.com/support, read on 2027-01-02.
(function () {
  const box = document.getElementById("netflix-together");
  if (!box) return;
  const $ = (name) => box.querySelector(`[data-t="${name}"]`);

  const COUNTDOWN = { text: "Open our movie countdown, set a start time and send the link. Everyone sees the same seconds.", href: "how-to-watch-movies-together-long-distance.html#movie-countdown" };
  const CALL = {
    facetime: "Call on FaceTime from a phone or tablet that is not playing the film. Wear headphones, so the film doesn't echo into the call.",
    other: "Start your call and leave screen sharing off. Wear headphones, so the film doesn't echo into the call.",
    chat: "",
  };

  function answer(device, call, accounts) {
    if (accounts === "one")
      return [
        "Get the others their own way in first.",
        "Every way to watch together plays the film from each household's own Netflix.",
        [
          "The account owner can add an extra member on a Standard or Premium plan without ads. It costs extra, and you both have to live in the same country.",
          "Or pick a free film on YouTube tonight. It works with a watch party too.",
        ],
      ];
    if (device === "computer")
      return [
        "Use a watch party extension.",
        "It keeps every player on the same second. When one of you pauses, everyone pauses.",
        [
          "Everyone opens Chrome on their computer and signs in to Netflix.",
          "One person opens the film, starts a room with Watchbear or Teleparty and sends the link.",
          CALL[call] || "Write in the panel next to the film. Watchbear has voice and cameras there as well.",
        ],
      ];
    if (device === "phone")
      return [
        "Press play together on a countdown.",
        "It is free and works in the Netflix app on any phone or tablet.",
        ["Everyone opens the same title in the Netflix app and pauses at 0:00.", COUNTDOWN, CALL[call] || "Write in your group chat. After a break, set a new countdown.", "Want it synced for you? Teleparty has phone apps. On an iPhone or iPad everyone needs its paid plan."],
      ];
    return [
      "Press play together on a countdown.",
      device === "tv" ? "Watch party extensions don't run on a TV. A countdown works on anything." : "An extension only works when everyone is on a computer. A countdown works on anything.",
      ["Everyone opens the same title on their own screen and pauses at 0:00.", { ...COUNTDOWN, text: "Open our movie countdown on your phone, set a start time and send the link. Everyone sees the same seconds." }, CALL[call] || "Write in your group chat. After a break, set a new countdown."],
    ];
  }

  function show() {
    const accounts = $("accounts").value;
    const [result, why, steps] = answer($("device").value, $("call").value, accounts);
    for (const name of ["device", "call"]) $(name).closest("label").hidden = accounts === "one";
    $("result").textContent = result;
    $("why").textContent = why;
    $("steps").replaceChildren(
      ...steps.map((step) => {
        const li = document.createElement("li");
        if (typeof step === "string") li.textContent = step;
        else {
          const a = document.createElement("a");
          a.href = step.href;
          a.textContent = step.text;
          li.append(a);
        }
        return li;
      }),
    );
  }

  box.querySelector("form").addEventListener("submit", (e) => e.preventDefault());
  box.addEventListener("change", show);
  box.hidden = false;
  show();
})();
