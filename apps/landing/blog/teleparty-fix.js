// Fix finder for the Teleparty post. Steps follow teleparty.com/support as read on 2027-01-01.
(function () {
  const box = document.getElementById("teleparty-fix");
  if (!box) return;
  const $ = (name) => box.querySelector(`[data-t="${name}"]`);
  const fields = ["problem", "device", "service"].map($);

  const REINSTALL = "Right-click the TP button, choose Remove from Chrome, and install Teleparty again to get the latest version. Everyone in the party does this.";
  const NEW_PARTY = "Start a new party and have everyone join with the new link.";
  const SAME_TITLE = "Open the same show and the same episode on the same service, each on your main account profile.";
  const ACCESS = "Check that the title plays in your own account and is available in your country.";
  const ANDROID_NETFLIX = "Netflix video won't play in the app? Restart the app, reset your Netflix password, then try mobile data instead of Wi-Fi.";

  function steps(problem, device, service) {
    if (device === "firefox") return ["Teleparty doesn't run on Firefox. Open the link in Chrome, Edge, Safari or Opera.", "Install Teleparty there and log in to the streaming service.", "Press play, then click the red TP button to start or join."];
    if (device === "tv") return ["Teleparty doesn't run on TVs, Chromecast, Roku or consoles.", "Use the extension on a computer and connect it to the TV with an HDMI cable.", "No cable? Try AirPlay mirroring if both devices support it. Some streaming services block it."];

    const app = device !== "computer";
    const list = [];
    if (device === "ios") list.push("Check your plan first. On iPhone and iPad you need Teleparty Premium to host and to join. On a computer, joining is free.");
    if (app) list.push("Open the Teleparty app and check that your service is listed. The apps support fewer services than the browser extension.");

    if (problem === "camera") {
      list.push("Camera and microphone need Teleparty Premium. On the free plan you can only see and hear the people who have it.");
      list.push(app ? "On Premium already? Allow the camera and microphone for Teleparty in your phone's settings." : "On Premium already? Click the icon to the left of the web address and allow the camera and microphone for this site.");
      list.push(app ? "Update the app, then open the party again." : REINSTALL);
      return list;
    }
    if (service === "premium" && (problem === "start" || problem === "link")) {
      list.push(problem === "start" ? "This service needs Teleparty Premium to start a party. Let a friend with Premium start it." : app ? "On a phone this service needs Teleparty Premium. From a computer you can join for free." : "This service needs a host with Teleparty Premium. Ask who started the party.");
    }

    if (problem === "link") {
      if (app) list.push("Log in to the streaming service inside the Teleparty app, then tap the party link again.");
      else list.push("Install Teleparty before you open the link, and log in to the streaming service.", "The link only opens the show. Press play, then click the red TP button at the top right to join.");
      list.push(ACCESS, NEW_PARTY);
    } else if (problem === "button") {
      if (app) list.push("The app has no TP button. Log in to the service in the app, open the Party tab and tap the invite button at the bottom left.");
      else list.push("Click the puzzle piece at the top right of the browser, find Teleparty and click the pin.", "Not in the list? Install it again.", "Press play on the show. The button turns red only when Teleparty finds a video.");
    } else if (problem === "start") {
      if (app) list.push("Log in to the streaming service inside the app. That already puts you in a party. Invite friends from the Party tab.");
      else {
        list.push("Log in to the service, choose the main account profile and press play.");
        if (service === "netflix") list.push("Look at the address. It has to start with netflix.com/watch/.");
        list.push("Pin Teleparty from the puzzle piece menu and click the red TP button.", REINSTALL);
      }
    } else if (problem === "sync") {
      list.push(app ? "Update the Teleparty app. Everyone else updates too." : "Everyone updates Teleparty to the latest version.", SAME_TITLE, NEW_PARTY);
      if (!app) list.push(REINSTALL);
    } else if (problem === "pause") {
      list.push("Ask in the chat who paused. One person's pause stops everyone.", SAME_TITLE, "Let one person leave at a time. When the pausing ends, the last one to leave has the slow connection.", NEW_PARTY);
    } else {
      list.push("Turn off autoplay for the next episode in the streaming service's settings.", SAME_TITLE, app ? "Update the Teleparty app." : "Update Teleparty to the latest version.", NEW_PARTY);
    }
    if (device === "android" && service === "netflix") list.push(ANDROID_NETFLIX);
    return list;
  }

  const text = (select) => select.selectedOptions[0].textContent;
  function show() {
    const items = steps(...fields.map((f) => f.value)).map((step) => {
      const li = document.createElement("li");
      li.textContent = step;
      return li;
    });
    $("steps").replaceChildren(...items);
    $("copy").textContent = "Copy a message for support";
  }

  $("copy").addEventListener("click", async () => {
    const tried = [...$("steps").children].map((li) => `- ${li.textContent}`).join("\n");
    const message = `Problem: ${text(fields[0])}\nDevice: ${text(fields[1])}\nService: ${text(fields[2])}\n\nI went through these steps and it still happens:\n${tried}\n`;
    try {
      await navigator.clipboard.writeText(message);
      $("copy").textContent = "Copied";
    } catch {
      $("copy").textContent = "Copying is blocked in this browser";
    }
  });
  box.querySelector("form").addEventListener("submit", (e) => e.preventDefault());
  box.addEventListener("change", show);
  box.hidden = false;
  show();
})();
