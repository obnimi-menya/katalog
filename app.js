{
  const $ = (s, k = document) => [...k.querySelectorAll(s)];
  const som = n => n == null ? "Цену подскажем" : n.toLocaleString("ru-RU").replace(/\s/g, "\u00a0") + "\u00a0сом";
  const vybor = { razmer: "standart", cvet: {} };

  const tekst = (id, cvet) => {
    const m = MODELI[id];
    return `Хочу заказать: ${m.imya}` + (m.razmer ? `, ${m.razmer}` : "") + (cvet ? `, расцветка «${cvet}»` : "")
      + (m.cena ? `. Цена ${som(m.cena)}` : ". Подскажите цену") + ".";
  };
  const ssylka = t => WHATSAPP ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}` : `https://ig.me/m/${INSTAGRAM}`;

  function obnovit() {
    for (const e of $("[data-cena]")) e.textContent = som(MODELI[e.dataset.cena].cena);
    const m = MODELI[vybor.razmer];
    document.getElementById("a-razmer").textContent = m.razmer;
    document.getElementById("a-ves").textContent = m.ves;
    document.getElementById("a-cena").textContent = som(m.cena);
    document.getElementById("foto-anatom").classList.toggle("bolshe", vybor.razmer === "komfort");
    for (const a of $("[data-zakaz]")) {
      const r = a.dataset.zakaz, id = r === "anatom" ? vybor.razmer : r;
      a.href = ssylka(id ? tekst(id, vybor.cvet[r]) : "Помогите выбрать подушку, не могу разобраться.");
      a.target = "_blank";
      a.rel = "noopener";
      if (r) a.textContent = vybor.cvet[r] ? `Заказать «${vybor.cvet[r]}»` : "Заказать в " + (WHATSAPP ? "WhatsApp" : "Директ");
    }
  }

  for (const [razdel, spisok] of Object.entries(RASCVETKI)) {
    const box = document.getElementById("cveta-" + razdel), glavnoe = document.getElementById("foto-" + razdel);
    if (spisok.length < 2) continue; // одна расцветка — выбирать не из чего
    const iznachalno = glavnoe.src, opisanie = glavnoe.alt;
    box.replaceChildren(...spisok.map(c => {
      const b = document.createElement("button"), i = new Image(), t = document.createElement("span");
      b.type = "button";
      b.setAttribute("aria-pressed", "false");
      i.loading = "lazy"; i.alt = ""; i.src = "foto/malo/" + c.fajl;
      t.textContent = c.imya;
      b.append(i, t);
      b.onclick = () => {
        const cvet = vybor.cvet[razdel] = vybor.cvet[razdel] === c.imya ? null : c.imya; // второе нажатие снимает выбор
        for (const x of $("button", box)) x.setAttribute("aria-pressed", String(x === b && !!cvet));
        const nuzhno = glavnoe.dataset.nuzhno = cvet ? "foto/" + c.fajl : iznachalno;
        if (cvet) glavnoe.src = "foto/malo/" + c.fajl; // маленькое уже загружено — цвет меняется сразу, чёткое подставится следом
        const krupno = new Image();
        krupno.onload = () => { if (glavnoe.dataset.nuzhno === nuzhno) glavnoe.src = nuzhno; };
        krupno.src = nuzhno;
        glavnoe.alt = cvet ? `${MODELI[razdel === "anatom" ? vybor.razmer : razdel].imya}, расцветка «${cvet}»` : opisanie;
        obnovit();
      };
      return b;
    }));
  }
  { // отзывы: стрелки листают ленту на одну карточку, пальцем она листается сама
    const l = document.getElementById("lenta"), nazad = document.getElementById("otz-nazad"), vpered = document.getElementById("otz-vpered");
    const shag = n => l.scrollBy({ left: n * (l.children[1].offsetLeft - l.children[0].offsetLeft), behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
    const kraya = () => { nazad.disabled = l.scrollLeft < 5; vpered.disabled = l.scrollLeft + l.clientWidth > l.scrollWidth - 5; };
    nazad.onclick = () => shag(-1);
    vpered.onclick = () => shag(1);
    l.addEventListener("scroll", kraya, { passive: true });
    new ResizeObserver(kraya).observe(l);
  }
  for (const r of $("input[name=razmer]")) r.onchange = () => { vybor.razmer = r.value; obnovit(); };
  for (const a of $("[data-razmer]")) a.onclick = () => { // с первого экрана — сразу на нужный размер
    vybor.razmer = a.dataset.razmer;
    document.getElementById("r-" + vybor.razmer).checked = true;
    obnovit();
  };
  vybor.razmer = document.querySelector("input[name=razmer]:checked").value; // «Назад» из WhatsApp помнит выбор
  obnovit();
}
