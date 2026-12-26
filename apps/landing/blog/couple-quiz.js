// "How well do you know me" quiz for two. The answers live in the link's #hash, so nothing is stored or sent.
(function () {
  const box = document.getElementById("couple-quiz");
  if (!box) return;
  const $ = (name) => box.querySelector(`[data-q="${name}"]`);

  // Links point at questions by position: only add to the end, never reorder.
  const questions = [
    ["What does your perfect evening look like?", ["At home, phone off", "Dinner somewhere new", "A film and a blanket", "Out with a lot of people"]],
    ["It has been a bad day. What helps most?", ["Talking it through", "An hour alone", "Something to eat", "A joke"]],
    ["What do you do first in the morning?", ["Look at my phone", "Make coffee or tea", "Shower", "Go back to sleep"]],
    ["Which trip would you book today?", ["A beach", "A big city", "Mountains", "Home, to see family"]],
    ["What annoys you the most?", ["People being late", "Loud chewing", "A messy room", "Slow replies"]],
    ["Your phone rings and it is an unknown number.", ["I answer", "I let it ring", "I look the number up", "I ask someone else to answer"]],
    ["What would you save for last on the plate?", ["The best bite", "The vegetables", "Nothing, I mix it all", "I never finish"]],
    ["How do you say sorry?", ["Straight away, in words", "With food or a small gift", "After a day of thinking", "I hope it goes away"]],
    ["You win a year's salary. What comes first?", ["A trip", "Savings", "A gift for someone", "Something I have wanted for years"]],
    ["Pick a superpower.", ["Teleporting", "Reading minds", "Stopping time", "Never needing sleep"]],
    ["Which film do you choose when nobody argues?", ["A comedy", "A thriller or horror", "A romance", "Something animated"]],
    ["How do you behave at a party?", ["Last to leave", "In the kitchen with one person", "With the pet", "Home by ten"]],
    ["What scares you a little?", ["Heights", "Spiders", "Deep water", "Speaking to a crowd"]],
    ["Which message do you like getting most?", ["Good morning", "A photo of something silly", "A long voice note", "I'm outside"]],
    ["What are you like when you are ill?", ["I need nobody", "I need everything", "I say I'm fine", "I search my symptoms"]],
    ["What would you do on a free Tuesday?", ["Sleep", "Tidy up", "See a friend", "Start a project I won't finish"]],
  ];
  const wanted = 10;
  const least = 5;

  let answers = []; // [question, option]
  let queue = [];
  let guess = null; // { name, at, right } while a partner is playing

  const show = (name) => {
    for (const part of ["start", "play", "send", "intro", "result"]) $(part).hidden = part !== name;
  };

  function shuffle(list) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }

  function ask(question, pick) {
    const [text, options] = questions[question];
    $("question").textContent = text;
    $("options").replaceChildren(
      ...options.map((option, i) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "quiet";
        button.textContent = option;
        button.addEventListener("click", () => pick(i));
        return button;
      }),
    );
    show("play");
  }

  function nextAnswer() {
    if (answers.length === wanted || !queue.length) return showSend();
    $("eyebrow").textContent = `Your answer ${answers.length + 1} of ${wanted}`;
    $("verdict").textContent = "";
    $("next").hidden = true;
    $("skip").hidden = queue.length <= wanted - answers.length;
    $("done").hidden = answers.length < least;
    ask(queue[0], (option) => {
      answers.push([queue.shift(), option]);
      nextAnswer();
    });
  }

  function showSend() {
    show("send");
    $("ready").textContent = `${answers.length} answers saved. Add your name and make the link.`;
    $("shared").hidden = true;
  }

  function nextGuess() {
    if (guess.at === answers.length) return showResult();
    const [question, right] = answers[guess.at];
    $("eyebrow").textContent = `Question ${guess.at + 1} of ${answers.length}. What did ${guess.name} say?`;
    $("verdict").textContent = "";
    $("skip").hidden = $("done").hidden = $("next").hidden = true;
    ask(question, (option) => {
      const hit = option === right;
      if (hit) guess.right++;
      guess.at++;
      const buttons = [...$("options").children];
      buttons.forEach((button) => (button.disabled = true));
      buttons[right].classList.add("right");
      if (!hit) buttons[option].classList.add("wrong");
      $("verdict").textContent = hit ? "Right." : `No. ${guess.name} said: ${questions[question][1][right]}.`;
      $("next").textContent = guess.at === answers.length ? "See the score" : "Next question";
      $("next").hidden = false;
      $("next").focus();
    });
  }

  function showResult() {
    const share = guess.right / answers.length;
    $("score").textContent = `${guess.right} of ${answers.length}`;
    $("meaning").textContent =
      share === 1 ? `You know ${guess.name} inside out.` : share >= 0.7 ? `You know ${guess.name} very well.` : share >= 0.4 ? "Not bad. The wrong ones are worth a call." : "Plenty left to talk about on the next call.";
    $("sent").textContent = "";
    show("result");
  }

  function start() {
    history.replaceState(null, "", location.pathname + location.search);
    guess = null;
    answers = [];
    queue = shuffle(questions.map((_, i) => i));
    nextAnswer();
  }

  async function copy(text, out, done, field) {
    try {
      await navigator.clipboard.writeText(text);
      out.textContent = done;
    } catch {
      if (field) field.select();
      out.textContent = field ? "Copy the selected link." : text;
    }
  }

  function readHash() {
    const params = new URLSearchParams(location.hash.slice(1));
    const code = params.get("quiz") || "";
    if (!/^([0-9a-z][0-3]){1,20}$/.test(code)) return false;
    const pairs = code.match(/../g).map((pair) => [parseInt(pair[0], 36), Number(pair[1])]);
    if (pairs.some(([question]) => question >= questions.length)) return false;
    answers = pairs;
    guess = { name: (params.get("name") || "").trim().slice(0, 20) || "Your partner", at: 0, right: 0 };
    $("invited").textContent = `${guess.name} made you a quiz`;
    $("about").textContent = `${answers.length} questions. Choose what you think ${guess.name} answered.`;
    show("intro");
    return true;
  }

  $("begin").addEventListener("click", start);
  $("again").addEventListener("click", start);
  $("accept").addEventListener("click", nextGuess);
  $("next").addEventListener("click", nextGuess);
  $("done").addEventListener("click", showSend);
  $("skip").addEventListener("click", () => {
    queue.shift();
    nextAnswer();
  });

  $("send").addEventListener("submit", (e) => {
    e.preventDefault();
    const code = answers.map(([question, option]) => question.toString(36) + option).join("");
    const name = $("name").value.trim();
    const hash = new URLSearchParams(name ? { quiz: code, name } : { quiz: code });
    $("link").value = `${location.origin}${location.pathname}#${hash}`;
    $("shared").hidden = false;
    $("copied").textContent = "Send it to your partner. They can play whenever they wake up.";
  });
  $("copy").addEventListener("click", () => copy($("link").value, $("copied"), "Link copied.", $("link")));
  $("tell").addEventListener("click", () => copy(`I got ${guess.right} of ${answers.length} on your quiz.`, $("sent"), "Score copied. Paste it in your chat."));

  window.addEventListener("hashchange", readHash);
  box.hidden = false;
  if (readHash()) {
    // Someone opened a quiz link: jump straight to it, and again once late layout has settled.
    const jump = () => box.scrollIntoView({ block: "center", behavior: "instant" });
    history.scrollRestoration = "manual";
    jump();
    window.addEventListener("load", jump, { once: true });
  }
})();
