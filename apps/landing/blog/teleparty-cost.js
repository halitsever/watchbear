// Who needs Teleparty Premium. Rules and US prices from teleparty.com/support as read on 2027-01-01.
(function () {
  const box = document.getElementById("teleparty-cost");
  if (!box) return;
  const $ = (name) => box.querySelector(`[data-t="${name}"]`);
  const MONTH = 6.59;
  const YEAR = 47.88;
  const money = (n) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  /** One camera user or iPhone user can also be the host, so the host only adds a plan when nobody else has one. */
  function bill(service, people, ios, camera) {
    const own = ios + camera;
    const host = service === "premium" && own === 0 ? 1 : 0;
    return { paying: own + host, host, free: people - own - host };
  }

  function show() {
    const read = (name) => Number($(name).value);
    const [people, ios, camera] = ["people", "ios", "camera"].map(read);
    const service = $("service").value;
    const result = $("result");
    const why = $("why");
    why.textContent = "";
    if (![people, ios, camera].every(Number.isInteger) || people < 2 || people > 1000 || ios < 0 || camera < 0) {
      result.textContent = "Enter whole numbers, from 2 to 1,000 people.";
      return;
    }
    if (ios + camera > people) {
      result.textContent = "That is more people than the party has. Lower one of the last two numbers.";
      return;
    }
    const { paying, host, free } = bill(service, people, ios, camera);
    if (!paying) {
      result.textContent = "Nobody pays.";
      why.textContent = `All ${people} of you can use the free plan.`;
      return;
    }
    result.textContent = `${paying} of ${people} ${paying === 1 ? "needs" : "need"} Premium: ${money(paying * MONTH)} for a month, or ${money(paying * YEAR)} for a year.`;
    const reasons = [];
    if (host) reasons.push("The person who starts the party needs it for this service.");
    else if (service === "premium") reasons.push("One of the people with Premium has to start the party.");
    if (ios) reasons.push(`${ios === 1 ? "The person" : `The ${ios} people`} on an iPhone or iPad can't join without it.`);
    if (camera) reasons.push(`${camera === 1 ? "One person needs" : `${camera} people need`} it for a camera or microphone.`);
    if (free) reasons.push(`${free === 1 ? "The other person joins" : `The other ${free} join`} free${service === "premium" ? " from a computer" : ""}.`);
    why.textContent = reasons.join(" ");
  }

  box.querySelector("form").addEventListener("submit", (e) => e.preventDefault());
  box.addEventListener("input", show);
  box.hidden = false;
  show();
})();
