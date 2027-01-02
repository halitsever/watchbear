// Floats a clip drawn on this page, to tell a browser problem from a site problem.
(function () {
  const box = document.getElementById("pip-test");
  if (!box) return;
  const find = (name) => box.querySelector(`[data-t="${name}"]`);
  const video = box.querySelector("video");
  const button = find("go");

  const say = (title, steps) => {
    find("result").textContent = title;
    find("steps").replaceChildren(
      ...steps.map((step) => {
        const li = document.createElement("li");
        li.textContent = step;
        return li;
      }),
    );
  };

  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 360;
  const pen = canvas.getContext("2d");
  const start = Date.now();
  let timer;
  function draw() {
    const seconds = Math.floor((Date.now() - start) / 1000);
    pen.fillStyle = "#14161a";
    pen.fillRect(0, 0, 640, 360);
    pen.fillStyle = "#d9b25f";
    pen.fillRect(0, 348, ((seconds % 60) / 59) * 640, 12);
    pen.textAlign = "center";
    pen.font = "600 96px system-ui, sans-serif";
    pen.fillText(`${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`, 320, 200);
    pen.font = "28px system-ui, sans-serif";
    pen.fillStyle = "#c9c9c9";
    pen.fillText("Test clip, no sound", 320, 270);
  }

  function play() {
    if (timer) return;
    draw();
    timer = setInterval(draw, 250);
    video.srcObject = canvas.captureStream(4);
    return video.play();
  }

  button.addEventListener("click", async () => {
    if (document.pictureInPictureElement === video) return document.exitPictureInPicture();
    try {
      await video.requestPictureInPicture();
    } catch (error) {
      if (error.name === "NotAllowedError") say("The browser refused. Click the button once more.", []);
      else say("Your browser can't float even this clip.", ["Update it: More, Help, About Google Chrome.", "On a work or school computer, ask the administrator whether the feature is switched off.", "Try the same page in another browser."]);
    }
  });
  video.addEventListener("enterpictureinpicture", () => {
    button.textContent = "Bring it back";
    say("It works. The small window should now be on top of everything.", [
      "If a film or stream won't float, the site's player is the reason, not Chrome.",
      "On that site, press play and try the Media control button at the top right of Chrome first.",
      "Then right-click the video twice and look for Picture in picture.",
      "Neither there? The site has switched it off for its player.",
    ]);
  });
  video.addEventListener("leavepictureinpicture", () => {
    button.textContent = "Float the test clip";
    say("The clip is back on the page.", ["Closed it yourself? Then everything works.", "If another video started floating, that is why. Chrome keeps one floating window at a time."]);
  });

  box.hidden = false;
  if (!document.pictureInPictureEnabled || !video.requestPictureInPicture || !canvas.captureStream) {
    video.hidden = button.hidden = true;
    say("This browser doesn't let a web page float a video.", ["Open this page in Chrome on a computer to run the test."]);
    return;
  }
  play()?.catch(() => {});
})();
