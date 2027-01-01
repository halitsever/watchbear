// Which Netflix party works for the devices in a group (tr and es pages).
// Teleparty facts follow teleparty.com/support, read on 2027-01-02.
(function () {
  const box = document.getElementById("party-check");
  if (!box) return;
  const on = (name) => box.querySelector(`[name="${name}"]`).checked;
  const out = (name) => box.querySelector(`[data-t="${name}"]`);

  const TEXT = {
    tr: {
      none: ["Önce cihazları seçin.", []],
      account: [
        "Önce Netflix hesabı gerekiyor.",
        [
          "Eklentiler filmi göndermiyor, yalnızca aynı saniyede tutuyor. İçeriği herkes kendi hesabından açıyor.",
          "Hesabı olmayan varsa o akşam YouTube'dan bir şey seçebilirsiniz. Watchbear orada da çalışıyor ve üyelik istemiyor.",
        ],
      ],
      watchbear: [
        "Watchbear yeterli, kimse para ödemez.",
        ["Herkes eklentiyi Chrome'a ekler ve Google ile giriş yapar.", "Biri Netflix'te bölümü açıp partiyi başlatır, davet linkini gönderir.", "Kamera ve mikrofon herkese ücretsiz, aynı anda 8 kişiye kadar."],
      ],
      chrome: "Herkes bilgisayarda Chrome açabiliyorsa Watchbear kullanın. Görüntülü konuşma da ücretsiz olur.",
      teleparty: "Teleparty gerekiyor, çünkü Watchbear telefonda ve tablette çalışmıyor.",
      either: "İki yol var: herkes Chrome'a geçer ya da Teleparty kurulur.",
      computer: "Bilgisayardakiler Teleparty'yi kendi tarayıcısına ekler: Chrome, Edge, Safari ya da Opera. Ücretsiz.",
      firefox: "Firefox'ta ikisi de çalışmıyor. O kişi Chrome ya da Edge açsın.",
      android: "Android telefon ve tablette Teleparty uygulaması kurulur, ücretsiz planla katılınır.",
      ios: "iPhone ve iPad'de partiye katılmak için bile Teleparty Premium gerekiyor. Aynı kişi bilgisayardan ücretsiz katılabilir.",
      camera: "Teleparty'de kamerasını ya da mikrofonunu açmak isteyen herkese Premium gerekiyor. Ücretsiz yol, yanında ayrı bir görüntülü arama açmak.",
      tv: "Televizyonda ikisi de yok. Bilgisayarı televizyona HDMI kablosuyla bağlayın.",
      tvOnly: "Televizyondan doğrudan olmuyor, bilgisayar gerekiyor.",
    },
    es: {
      none: ["Primero elige los dispositivos.", []],
      account: [
        "Primero hace falta una cuenta de Netflix.",
        [
          "Las extensiones no envían la película, solo mantienen a todos en el mismo segundo. Cada persona la abre desde su cuenta.",
          "Si alguien no tiene cuenta, elijan algo en YouTube. Watchbear también funciona ahí y no pide suscripción.",
        ],
      ],
      watchbear: [
        "Con Watchbear basta y nadie paga.",
        ["Todos añaden la extensión a Chrome y entran con Google.", "Alguien abre el episodio en Netflix, monta la fiesta y manda el enlace.", "La cámara y el micrófono son gratis para todos, hasta 8 personas a la vez."],
      ],
      chrome: "Si todos pueden abrir Chrome en una computadora, usen Watchbear. La videollamada también es gratis.",
      teleparty: "Hace falta Teleparty, porque Watchbear no funciona en celulares ni tablets.",
      either: "Hay dos caminos: que todos usen Chrome o instalar Teleparty.",
      computer: "En la computadora, cada quien añade Teleparty a su navegador: Chrome, Edge, Safari u Opera. Es gratis.",
      firefox: "En Firefox no funciona ninguna de las dos. Esa persona tiene que abrir Chrome o Edge.",
      android: "En un celular o tablet Android se instala la app de Teleparty y se entra con el plan gratis.",
      ios: "En iPhone y iPad hace falta Teleparty Premium incluso para unirse. La misma persona entra gratis desde una computadora.",
      camera: "En Teleparty, cada persona que quiera encender su cámara o micrófono necesita Premium. La opción gratis es abrir una videollamada aparte.",
      tv: "En la tele no está ninguna de las dos. Conecten la computadora a la tele con un cable HDMI.",
      tvOnly: "Directamente desde la tele no se puede, hace falta una computadora.",
    },
  };
  const t = TEXT[document.documentElement.lang.slice(0, 2)] || TEXT.es;

  function answer() {
    const d = Object.fromEntries(["chrome", "other", "firefox", "android", "ios", "tv"].map((n) => [n, on(n)]));
    if (!Object.values(d).some(Boolean)) return t.none;
    if (!on("accounts")) return t.account;
    const phone = d.android || d.ios;
    const computer = d.chrome || d.other || d.firefox;
    const extra = d.tv ? [t.tv] : [];
    if (!phone && !computer) return [t.tvOnly, [t.tv, t.chrome]];
    if (!phone && !d.other && !d.firefox) return [t.watchbear[0], [...t.watchbear[1], ...extra]];
    const steps = [];
    if (!phone) steps.push(t.chrome);
    if (computer) steps.push(t.computer);
    if (d.firefox) steps.push(t.firefox);
    if (d.android) steps.push(t.android);
    if (d.ios) steps.push(t.ios);
    if (on("camera")) steps.push(t.camera);
    return [phone ? t.teleparty : t.either, [...steps, ...extra]];
  }

  function show() {
    const [result, steps] = answer();
    out("result").textContent = result;
    out("steps").replaceChildren(
      ...steps.map((step) => {
        const li = document.createElement("li");
        li.textContent = step;
        return li;
      }),
    );
  }

  box.addEventListener("change", show);
  box.hidden = false;
  show();
})();
