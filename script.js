/* ==========================================================
   KARBON — etkileşimler
   WhatsApp numarası, telefon ve adresi buradan değiştirin.
   ========================================================== */
const WHATSAPP_NUMBER = "905321112233";   // + olmadan
const PHONE_DISPLAY = "0532 111 22 33";
const PHONE_TEL = "+905321112233";
const ADDRESS = "Beşevler Küçük Sanayi Sitesi, Nilüfer, Bursa";

/* Saatler (0 = Pazar) */
const HOURS = {
  0: ["10:00", "17:00"],
  1: ["08:30", "19:30"], 2: ["08:30", "19:30"], 3: ["08:30", "19:30"],
  4: ["08:30", "19:30"], 5: ["08:30", "19:30"], 6: ["08:30", "19:30"],
};

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const wa = (msg) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
const setWa = (a, msg) => { a.href = wa(msg); a.target = "_blank"; a.rel = "noopener"; };

/* ---------- Linkler ---------- */
$$(".js-wa").forEach((a) => setWa(a, a.dataset.msg || "Merhaba, aracım için fiyat almak istiyorum."));
$$(".js-tel").forEach((a) => (a.href = `tel:${PHONE_TEL}`));
$$(".js-phone").forEach((el) => (el.textContent = PHONE_DISPLAY));
$$(".js-dir").forEach((a) => { a.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`; a.target = "_blank"; a.rel = "noopener"; });

/* ---------- Header & FAB ---------- */
const header = $("#header");
const fab = $(".fab");
const onScroll = () => {
  header.classList.toggle("is-scrolled", scrollY > 40);
  fab.classList.toggle("is-visible", scrollY > innerHeight * 0.7);
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Mobil menü ---------- */
const burger = $("#burger");
const nav = $("#nav");
const setNav = (open) => {
  nav.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
  document.body.style.overflow = open ? "hidden" : "";
};
burger.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
$$("a", nav).forEach((a) => a.addEventListener("click", () => setNav(false)));

/* ---------- Görünce belir ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("is-in");
    setTimeout(() => (e.target.style.transitionDelay = ""), 1300);
    io.unobserve(e.target);
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
$$(".reveal").forEach((el) => {
  const sibs = $$(":scope > .reveal", el.parentElement);
  el.style.transitionDelay = `${Math.min(sibs.indexOf(el), 5) * 80}ms`;
  io.observe(el);
});

/* ---------- Boş randevu (görsel canlılık) ---------- */
(function slots() {
  const h = new Date().getHours();
  $("#slotsLeft").textContent = h < 12 ? 6 : h < 16 ? 4 : 2;
})();

/* ---------- Paketler: araç tipi ---------- */
const vLabels = { sedan: "Sedan / Hatchback", suv: "SUV / Crossover", van: "Ticari / Minivan" };
let vType = "sedan";
const pkgs = $$(".pkg");
const updatePkgLinks = () => {
  pkgs.forEach((p) => {
    const btn = $(".js-pkg", p);
    setWa(btn, `Merhaba, "${p.dataset.name}" paketi için fiyat almak istiyorum.\nAraç tipi: ${vLabels[vType]}\nMarka / model: `);
  });
};
$$(".vtype__btn").forEach((b) => {
  b.addEventListener("click", () => {
    vType = b.dataset.v;
    $$(".vtype__btn").forEach((x) => { x.classList.toggle("is-active", x === b); x.setAttribute("aria-checked", x === b); });
    pkgs.forEach((p) => {
      const amt = $(".amt", p);
      amt.classList.add("is-flip");
      setTimeout(() => { amt.textContent = p.dataset[vType]; amt.classList.remove("is-flip"); }, 180);
    });
    updatePkgLinks();
  });
});
updatePkgLinks();

/* ---------- Önce / Sonra ---------- */
const BA = [
  { id: "photo-1494976388531-d1058494cdd8", desc: "<b>Ford Mustang · Pasta Cila</b> — Hare ve ince çizikler 3 aşamalı makine pasta ile giderildi, koruyucu wax uygulandı.", msg: "Merhaba, aracıma pasta cila yaptırmak istiyorum. Fiyat alabilir miyim?" },
  { id: "photo-1601362840469-51e4d8d58785", desc: "<b>BMW 7 Serisi · Seramik Kaplama</b> — Pasta cila sonrası 9H seramik kaplama; ayna parlaklığı ve su itici yüzey.", msg: "Merhaba, aracıma seramik kaplama yaptırmak istiyorum. Fiyat alabilir miyim?" },
  { id: "photo-1489824904134-891ab64532f1", desc: "<b>Far Temizliği</b> — Sararmış ve matlaşmış farlar zımpara + polisaj ile şeffaflaştırıldı, UV koruma uygulandı.", msg: "Merhaba, far temizliği yaptırmak istiyorum. Fiyat alabilir miyim?" },
];
const compare = $("#compare");
const range = $("#baRange");
const baBefore = $("#baBefore");
const baAfter = $("#baAfter");
const baDesc = $("#baDesc");
const baCta = $("#baCta");
const baUrl = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&h=900&q=80`;
BA.forEach(({ id }) => { const i = new Image(); i.src = baUrl(id); });

range.addEventListener("input", () => compare.style.setProperty("--pos", `${range.value}%`));
$$(".ba-tab").forEach((t) => {
  t.addEventListener("click", () => {
    const d = BA[+t.dataset.ba];
    $$(".ba-tab").forEach((x) => x.classList.toggle("is-active", x === t));
    baBefore.src = baAfter.src = baUrl(d.id);
    baDesc.innerHTML = d.desc;
    setWa(baCta, d.msg);
    range.value = 50;
    compare.style.setProperty("--pos", "50%");
  });
});
// Görününce kısa bir "kaydır" ipucu
new IntersectionObserver((en, obs) => {
  if (en[0].isIntersecting) { compare.classList.add("is-hint"); obs.disconnect(); }
}, { threshold: 0.6 }).observe(compare);

/* ---------- Fiyat formu → WhatsApp ---------- */
const form = $("#quoteForm");
const err = $("#quoteErr");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const svcs = fd.getAll("svc");
  if (!svcs.length) { err.textContent = "Lütfen en az bir hizmet seçin."; return; }
  err.textContent = "";
  const car = (fd.get("car") || "").trim();
  const name = (fd.get("name") || "").trim();
  let msg = `Merhaba KARBON, fiyat almak istiyorum.\n\n🚗 Araç tipi: ${fd.get("vtype")}`;
  if (car) msg += `\n🔧 Marka / model: ${car}`;
  msg += `\n✨ Hizmetler: ${svcs.join(", ")}`;
  if (name) msg += `\n👤 Ad: ${name}`;
  msg += `\n\n(Aracımın fotoğraflarını da ekliyorum.)`;
  window.open(wa(msg), "_blank", "noopener");
});
$$('input[name="svc"]', form).forEach((c) => c.addEventListener("change", () => (err.textContent = "")));

/* ---------- Açık / kapalı ---------- */
(function status() {
  const now = new Date();
  const d = now.getDay();
  const m = now.getHours() * 60 + now.getMinutes();
  const toMin = (s) => { const [h, mm] = s.split(":").map(Number); return h * 60 + mm; };
  const [o, c] = HOURS[d];
  const el = $("#openStatus");
  const txt = $("span", el);
  if (m >= toMin(o) && m < toMin(c)) {
    txt.textContent = `Şu an açık · ${c}'a kadar`;
  } else {
    el.classList.add("is-closed");
    txt.textContent = m < toMin(o) ? `Şu an kapalı · Bugün ${o}'da açılıyor` : `Şu an kapalı · Yarın ${HOURS[(d + 1) % 7][0]}'da açılıyor`;
  }
})();

$("#year").textContent = new Date().getFullYear();
