// Chooser for the Netflix on Discord post. Discord facts follow its Go Live help page.
(function () {
  const box = document.getElementById("discord-share");
  if (!box) return;
  const $ = (name) => box.querySelector(`[data-t="${name}"]`);

  const LIVE = ["Join a voice channel, or start a call in a direct message.", "Click Share Your Screen and pick the window that plays the video.", "Press Go Live. Friends click your name and choose Watch Stream."];
  const SOUND = "No sound for your friends? Discord sends sound from its Windows and Mac apps, its mobile apps and Chrome. On Linux or in another browser they get the picture only.";
  const SYNC = ["Everyone opens the same title in Chrome, each on their own account.", "One person starts a room with a watch party extension and posts the link in the Discord chat.", "Stay in the voice channel to talk. Wear headphones, or your microphone sends the film back to the others."];

  function answer(what, device, accounts) {
    if (what === "youtube") return ["Use Discord's Watch Together.", "It is built for YouTube and keeps everyone in sync. No screen share needed.", ["Join a voice channel or a call and open the App Launcher.", "Pick Watch Together.", "Friends in the channel join from its tile. Add videos by link or search."]];
    if (what === "own") return ["Share your screen with Go Live.", "A video of your own has no copy protection, so your friends see the picture.", [...(device === "phone" ? ["Move to a computer if you can. A phone also shows your notifications to everyone."] : []), ...LIVE, SOUND]];
    if (accounts === "no") return ["Meet in person, or pick something free.", "A shared Netflix window often arrives black, and every other way needs an account for each household.", ["Look for a free film on YouTube and open it with Discord's Watch Together.", "Or share a video you own with Go Live."]];
    if (device === "phone") return ["Count down and press play together.", "A Netflix picture shared from a phone often arrives black, and watch party extensions such as Watchbear need a computer.", ["Join the Discord call on voice.", "Everyone opens the same title in the Netflix app and pauses at 0:00.", "Count down from three and press play. Do it again after a break."]];
    return ["Keep Discord for voice and sync the film.", "Nobody's screen is shared, so there is no black picture and no blur.", SYNC];
  }

  function show() {
    const [result, why, steps] = answer($("what").value, $("device").value, $("accounts").value);
    const protectedVideo = $("what").value === "netflix";
    $("accounts").closest("label").hidden = !protectedVideo;
    $("device").closest("label").hidden = $("what").value === "youtube";
    $("result").textContent = result;
    $("why").textContent = why;
    $("steps").replaceChildren(
      ...steps.map((step) => {
        const li = document.createElement("li");
        li.textContent = step;
        return li;
      }),
    );
  }

  box.querySelector("form").addEventListener("submit", (e) => e.preventDefault());
  box.addEventListener("change", show);
  box.hidden = false;
  show();
})();
