// App chooser for "app to watch movies together". Facts follow each app's own pages, read on 2027-01-01.
(function () {
  const box = document.getElementById("watch-app");
  if (!box) return;
  const $ = (name) => box.querySelector(`[data-t="${name}"]`);

  const ACCOUNTS = "Check that everyone has their own access to the film. These apps share the position in the film, not the film.";
  const SERVICE = {
    computer: [
      "Use a browser extension.",
      "It works in the streaming site itself and needs no extra app.",
      ["For Netflix, YouTube or Vimeo in Chrome, install Watchbear. We make it. It is free, video chat included.", "For Disney+, Hulu, Prime Video or HBO Max, install Teleparty. Its free plan covers them, but not your own camera.", ACCOUNTS],
    ],
    android: [
      "Use Rave or Teleparty.",
      "Both have an Android app that is free to start with.",
      ["Everyone installs the same app.", "On a phone, check first that your streaming service is listed in it.", ACCOUNTS],
    ],
    iphone: [
      "Use Hearo.",
      "It is free to download for iPhone, iPad and Android, so a mixed group gets in.",
      ["Everyone installs Hearo, and one person sends the party link.", "Teleparty works too, but each person on an iPhone or iPad needs Premium.", "Skip Rave. Apple took it out of the App Store, so new iPhone users can't install it.", ACCOUNTS],
    ],
    apple: [
      "Use SharePlay in FaceTime.",
      "It is built into iPhone, iPad and Mac, so nobody installs a party app.",
      ["Start a FaceTime call and open the app of your streaming service.", "Play the film and choose SharePlay when it asks.", "It doesn't ask? Then that service may not take part. Use Hearo instead.", ACCOUNTS],
    ],
  };
  const YOUTUBE = [
    "Use Watch2Gether.",
    "It runs in the browser on phones and computers, and a temporary room needs no account.",
    ["Open w2g.tv and create a room.", "Send the link to your friends.", "Paste the YouTube link into the room.", "Already in a Discord call? Its own Watch Together does the same."],
  ];
  const OWN = [
    "Share your screen in a call.",
    "Only you have the file, so the others have to watch your picture.",
    ["Call your friends on Discord, Zoom or Google Meet.", "Share the window with the film, not your whole screen.", "Turn on the option that shares sound too.", "For a better picture, send them the file before the evening and count down together."],
  ];

  function show() {
    const what = $("what").value;
    $("device").closest("label").hidden = what !== "service";
    const [result, why, steps] = what === "youtube" ? YOUTUBE : what === "own" ? OWN : SERVICE[$("device").value];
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
