// Tells what opened at the side of Chrome and how to close it.
// Steps follow support.google.com/chrome (answers 13156494, 2391819, 16971124, 16283624), read on 2027-01-02.
(function () {
  const box = document.getElementById("side-panel");
  if (!box) return;
  const find = (name) => box.querySelector(`[data-t="${name}"]`);

  const ANSWERS = {
    builtin: [
      "This is Chrome's own side panel.",
      ["Click Close, the X at the top right of the panel.", "Look for its icon on the toolbar, next to your profile picture. Right-click it and choose Unpin, so a stray click can't open it again."],
    ],
    search: [
      "This is Google Search in the side panel.",
      ["Click Close, the X at the top right of the panel.", "Right-click the Google Search icon on the toolbar and choose Unpin."],
    ],
    gemini: [
      "This is Gemini in Chrome.",
      [
        "Close the panel.",
        "Right-click Ask Gemini at the top of the browser and choose Unpin Gemini.",
        "To hide it in every place, open Settings, AI innovations, Gemini in Chrome. Turn off Show Gemini at the top of the browser, and the menu bar or system tray switch below it.",
      ],
    ],
    tabs: [
      "These are vertical tabs, not the side panel.",
      ["Right-click any tab and choose Show Tabs Horizontally. Your tabs go back to the top.", "The same choice is in Settings, Appearance, under Tab position."],
    ],
    split: [
      "This is split view: two tabs in one window.",
      [
        "Click Close at the bottom right of the page you don't need.",
        "To keep both pages as normal tabs, click the split view icon left of the address bar and choose Separate split view.",
        "If it opens when you drag a tab, go to Settings, Appearance and turn off Allow split view drag-and-drop.",
      ],
    ],
    extension: [
      "An extension opened this panel.",
      ["Click Close at the top right of the panel.", "Open the puzzle piece menu and unpin the extension, so its icon is off the toolbar.", "If it still opens by itself, turn the extension off on chrome://extensions."],
    ],
  };

  function show() {
    const [name, steps] = ANSWERS[find("what").value];
    find("name").textContent = name;
    find("steps").replaceChildren(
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
