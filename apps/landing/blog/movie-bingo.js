// Movie bingo card. The card and its marks live in the link's #hash, so nothing is stored or sent.
(function () {
  const box = document.getElementById("movie-bingo");
  if (!box) return;
  const $ = (name) => box.querySelector(`[data-b="${name}"]`);

  // Links point at squares by position: only add to the end of a list, never reorder.
  const any = [
    "Someone looks in a mirror", "A phone rings at a bad time", "It starts to rain", "Somebody runs for a door", "A secret comes out", "Two people argue in a car",
    "Someone wakes up suddenly", "A joke lands badly", "A photo from the past", "Someone hides something", "A stare out of a window", "A song you all know",
    "A door left open", "Somebody lies to a friend", "An old friend returns", "A plan goes wrong", "Someone drops a glass", "A long silence",
    "A child says something wise", "The title is said out loud",
  ];
  const kinds = {
    any,
    horror: [
      "The phone has no signal", "A mirror scare", "\"Let's split up\"", "The dog notices first", "The car won't start", "A flashlight flickers",
      "Someone goes into the basement", "It isn't really over", "A creaking floor", "\"Is anybody there?\"", "A false scare", "A child's drawing",
      "Someone trips while running", "The power goes out", "An old newspaper story", "A door closes by itself", "Nobody believes them", "A strange neighbor",
      "Whispering", "The killer was in the house",
    ],
    action: [
      "Walking away from an explosion", "A countdown stops at the last second", "The villain explains the plan", "\"We've got company\"", "A fight in a moving vehicle", "A phone call mid-fight",
      "A hack in ten seconds", "The hero is out of bullets", "A car goes through a market", "Somebody jumps off a roof", "A traitor on the team", "One last job",
      "A bad guy who can't aim", "A helicopter", "\"Get down!\"", "A wound that heals by the next scene", "A briefcase", "The boss takes the hero off the case",
      "A motorbike", "A quiet talk before the big fight",
    ],
    romcom: [
      "Someone spills a drink on them", "A run through an airport", "A makeover scene", "The best friend has the best lines", "One honest sentence would fix this", "A big speech in public",
      "Rain at the worst moment", "They hate each other at first", "A fake relationship", "An ex shows up", "A wedding", "They almost kiss",
      "A job in a magazine or bakery", "A dance", "A bet or a secret deal", "Crying with ice cream", "A huge apartment", "A letter or voicemail",
      "They share an umbrella", "A kiss at the end",
    ],
    holiday: [
      "Somebody who doesn't do Christmas", "Snow right on cue", "A small-town festival", "A family argument at dinner", "A last-minute gift", "A choir or carols",
      "Big city, small town", "A bakery or an inn in trouble", "Matching pajamas", "Hot chocolate", "A tree is chosen", "A snowball fight",
      "An old family recipe", "A widowed parent", "A flight is cancelled", "Santa winks", "Mistletoe", "Decorations fall down",
      "Somebody quits their job", "A kiss in the snow",
    ],
    finale: [
      "A flashback to episode one", "A character comes back", "Someone dies off screen", "A wedding", "A time jump", "A last look at an empty room",
      "A song from an earlier season", "Two enemies make peace", "Someone moves away", "A group hug", "A question stays open", "A line from the first episode",
      "Everyone at one table", "A baby", "A letter is read out", "Someone turns off the light", "A scene you saw coming", "A cameo",
      "A long goodbye", "Somebody in the room cries",
    ],
  };
  const size = 4;
  const count = size * size;
  const lines = [];
  for (let i = 0; i < size; i++) {
    lines.push([...Array(size).keys()].map((j) => i * size + j), [...Array(size).keys()].map((j) => j * size + i));
  }
  lines.push([...Array(size).keys()].map((i) => i * (size + 1)), [...Array(size).keys()].map((i) => (i + 1) * (size - 1)));

  let card = null; // { kind, squares: [index], marks: Set }

  function draw(kind) {
    const list = kinds[kind].map((_, i) => i);
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    card = { kind, squares: list.slice(0, count), marks: new Set() };
  }

  function save() {
    const code = card.squares.map((n) => n.toString(36)).join("");
    const marks = [...card.marks].reduce((sum, i) => sum + 2 ** i, 0).toString(36);
    history.replaceState(null, "", `#card=${card.kind}.${code}.${marks}`);
  }

  function render() {
    const won = lines.filter((line) => line.every((i) => card.marks.has(i)));
    const hit = new Set(won.flat());
    $("grid").replaceChildren(
      ...card.squares.map((square, i) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = kinds[card.kind][square];
        button.setAttribute("aria-pressed", String(card.marks.has(i)));
        button.classList.toggle("line", hit.has(i));
        button.addEventListener("click", () => {
          card.marks.has(i) ? card.marks.delete(i) : card.marks.add(i);
          save();
          render();
          $("grid").children[i].focus();
        });
        return button;
      }),
    );
    $("status").textContent = won.length
      ? `Bingo! ${won.length === 1 ? "You have a full line" : `You have ${won.length} full lines`}. Type "bingo" in the chat.`
      : `${card.marks.size} of ${count} marked. Four in a row wins, in any direction.`;
    $("kind").value = card.kind;
    $("play").hidden = false;
  }

  function deal(kind) {
    draw(kind);
    save();
    $("copied").textContent = "";
    render();
  }

  function readHash() {
    const params = new URLSearchParams(location.hash.slice(1));
    const invite = params.get("bingo");
    if (invite && Object.hasOwn(kinds, invite)) {
      deal(invite);
      return true;
    }
    const [kind, code = "", marks = "0"] = (params.get("card") || "").split(".");
    if (!Object.hasOwn(kinds, kind) || !/^[0-9a-z]{16}$/.test(code) || !/^[0-9a-z]{1,4}$/.test(marks)) return false;
    const squares = [...code].map((c) => parseInt(c, 36));
    if (new Set(squares).size !== count || squares.some((n) => n >= kinds[kind].length)) return false;
    const mask = parseInt(marks, 36);
    card = { kind, squares, marks: new Set(squares.map((_, i) => i).filter((i) => Math.floor(mask / 2 ** i) % 2)) };
    render();
    return true;
  }

  $("form").addEventListener("submit", (e) => {
    e.preventDefault();
    deal($("kind").value);
  });
  $("invite").addEventListener("click", async () => {
    const link = `${location.origin}${location.pathname}#bingo=${card.kind}`;
    try {
      await navigator.clipboard.writeText(link);
      $("copied").textContent = "Link copied. Everyone who opens it gets a different card.";
    } catch {
      $("copied").textContent = link;
    }
  });

  window.addEventListener("hashchange", readHash);
  box.hidden = false;
  if (readHash()) {
    const jump = () => box.scrollIntoView({ block: "start", behavior: "instant" });
    history.scrollRestoration = "manual";
    jump();
    window.addEventListener("load", jump, { once: true });
  }
})();
