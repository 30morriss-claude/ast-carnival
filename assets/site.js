/* Builds every page from content.js. You never need to edit this file. */
(() => {
  const { isBlank, filled, escapeHtml, curly, parseTaiwanTime, taiwanDate, countdown, dayLabel, textOn, telLink, handle, safeUrl, typoHint } = Helpers;
  const page = document.body.dataset.page;
  const MENU = [["index", "Home", "sign"], ["info", "Info", "camera"], ["spirit-week", "Spirit Week", "star"], ["schedule", "Schedule", "clapper"], ["raffle", "Raffle", "ticket"], ["booths", "Booths", "tent"], ["speakers", "Speakers", "megaphone"], ["contacts", "Contacts", "phone"]];

  /* ---------- A typo in content.js: be polite to visitors, precise to editors ---------- */
  if (typeof CARNIVAL === "undefined") {
    const problem = window.contentProblem;
    document.body.innerHTML = `<main class="problem"><h1>Back in a moment</h1><p>We're updating this page. Please refresh in a few minutes.</p>
      <p class="problem__editor"><b>Editing the site?</b> ${problem ? `There's a typo in content.js, near line ${Number(problem.line)}. ${typoHint(problem.message)}` : "The file content.js didn't load. Check that it's still there and spelled the same."}</p></main>`;
    return;
  }

  const C = CARNIVAL;
  const part = name => C[name] || {};
  const event = part("event"), soonWords = part("comingSoon");
  const say = text => escapeHtml(curly(text)).replace(/\r?\n/g, "<br>");
  const SOON = say(soonWords.label) || "Coming soon";
  const link = url => escapeHtml(safeUrl(url));
  const now = () => Date.now();

  /* ---------- Shared pieces ---------- */
  // The menu is a strip of movie film with one frame per page. The page you are on is the frame in the light.
  function menu() {
    const colors = filled(part("spiritWeek").days).map(d => escapeHtml(d.color));
    return `<a class="skip" href="#main">Skip to content</a>
      <nav class="reel" aria-label="Main menu"><ul style="--at:${MENU.findIndex(m => m[0] === page)}">${MENU.map(([id, label, art]) => `<li><a href="${id}.html"${id === page ? ' aria-current="page"' : ""}>${Art.frame(art, colors)}<span>${label}</span></a></li>`).join("")}</ul></nav>`;
  }

  function footer() {
    return `<footer class="footer"><div class="ropes" aria-hidden="true"></div>
      <p class="billing"><span><b>${say(event.school)}</b> <i>presents</i></span> <span><b>${say(event.name)}</b> <b class="billing__title">${say(event.title)}</b></span> <span><i>directed by</i> <b>${say(event.directedBy)}</b></span> <span><i>starring</i> <b>${say(event.audience)}</b></span>${isBlank(event.websiteBy) ? "" : ` <span><i>website by</i> <b>${say(event.websiteBy)}</b></span>`}</p>
      <p class="footer__date">${say(event.date)}</p>
      <p class="footer__small"><a href="contacts.html">${say(part("contacts").title) || "Contacts"}</a><span>Photos: Pexels</span></p></footer>`;
  }

  // The theatre sign at the top of every inner page
  const marquee = (inner, extra = "") => `<div class="marquee ${extra}"><div class="marquee__sign"><div class="marquee__board">${inner}</div></div><div class="marquee__under" aria-hidden="true"></div></div>`;
  const pageName = (MENU.find(m => m[0] === page) || [])[1];
  const [first, ...rest] = String(event.name || "Home").split(" ");
  const theatre = `<a class="theatre" href="index.html">${say(first)} <span>${say(rest.join(" "))}</span></a>`;
  const pageSign = (section, second) => {
    const title = String(section.title || pageName);
    return `<div class="entrance">${theatre}${marquee(`<h1 class="marquee__title${title.length > 16 ? " marquee__title--long" : ""}" style="--letters:${title.length}">${say(title)}</h1>${second ? `<p class="marquee__second">${say(second)}</p>` : ""}`)}</div>
    ${section.intro ? `<p class="intro">${say(section.intro)}</p>` : ""}`;
  };
  // An empty list still shows one "Coming soon" card
  const listOf = list => Array.isArray(list) && list.length ? list : [{}];

  const button = (href, label, kind = "") => `<a class="button ${kind}" href="${href}"><span>${label}</span>${Art.icons.arrow}</a>`;

  // Poster case from a cinema lobby. Used for booths and for the home page line-up.
  function posterCase({ tag = "article", href, light, art, photo, title, text, soon, label }) {
    const picture = safeUrl(photo) ? `<img src="${link(photo)}" alt="" loading="lazy" data-art="${art}">` : Art.poster(art);
    return `<${tag} class="case"${href ? ` href="${href}"` : ""}${soon ? " data-soon" : ""}${label ? ` aria-label="${label}"` : ""}>
      <p class="case__light">${light}</p><div class="case__poster">${picture}</div>
      ${title ? `<div class="case__words"><h2 class="case__title">${title}</h2>${text ? `<p>${text}</p>` : ""}</div>` : ""}</${tag}>`;
  }

  /* ---------- Home ---------- */
  // Where each letter of the sign sits in the two hero pictures: [centre %, middle %, width %], and how tall a letter is.
  // Each one is a copy of that piece of the picture with its bright parts turned off, which flickers away as the letter lights up.
  const LETTERS = {
    wide: { tall: 18.4, at: [[22.2, 37.5, 6.5], [29.1, 38.2, 7.4], [36.4, 35.8, 7.2], [43.1, 33.4, 6.1], [49.4, 31.1, 6.4], [57.2, 31.1, 9.1], [65.3, 33.2, 7.2], [72.7, 33.2, 7.3], [79.7, 34.4, 7.1]] },
    tall: { tall: 10.6, at: [[8.9, 32.1, 9.7], [19.1, 32.5, 11], [29.9, 31.1, 10.8], [39.9, 29.8, 9.2], [49.1, 28.5, 9.6], [60.7, 28.5, 13.3], [72.6, 29.7, 10.8], [83.7, 29.7, 11], [94.1, 30.4, 10.7]] },
  };
  const unlit = kind => LETTERS[kind].at.map(([x, y, w], i) => {
    const h = LETTERS[kind].tall, left = x - w / 2, top = y - h / 2, n = v => +v.toFixed(2);
    return `<i class="unlit unlit--${kind}" style="left:${n(left)}%;top:${n(top)}%;width:${w}%;height:${h}%;background-size:${n(1e4 / w)}% ${n(1e4 / h)}%;background-position:${n(left / (100 - w) * 100)}% ${n(top / (100 - h) * 100)}%;--i:${i}"></i>`;
  }).join("");

  function home() {
    const h = part("home"), week = part("spiritWeek");
    const days = filled(week.days), longest = Math.max(6, ...days.flatMap(d => String(d.theme || "").split(/[\s-]+/).map(word => word.length)));
    const ready = {
      booths: filled(part("booths").list).length, raffle: filled(part("raffle").prizes).length + filled(part("raffle").howToEnter).length,
      speakers: filled(part("speakers").list).length, schedule: filled(part("schedule").items).length,
      info: filled((part("info").cards || []).map(c => ({ text: c.text, points: c.points }))).length,
    };
    const next = [["booths", "tent"], ["raffle", "ticket"], ["speakers", "megaphone"], ["schedule", "clapper"], ["info", "camera"]];
    return `<section class="hero"><div class="scene"><div class="scene__frame">
          <picture><source media="(max-aspect-ratio: 11/10)" srcset="assets/hero/eaglewood-tall.webp"><img class="scene__photo" src="assets/hero/eaglewood-wide.webp" alt="The giant EAGLEWOOD sign lit up on a hillside at night, above a glowing Ferris wheel" fetchpriority="high"></picture>
          <div class="sky"><i class="beam beam--a"></i><i class="beam beam--b"></i><i class="beam beam--c"></i><i class="beam beam--d"></i></div>
          <svg width="0" height="0" aria-hidden="true"><filter id="unlit" color-interpolation-filters="sRGB"><feComponentTransfer>${["R", "G", "B"].map(c => `<feFunc${c} type="table" tableValues="0 .1 .125 .14 .15 .16"/>`).join("")}</feComponentTransfer></filter></svg>
          ${unlit("wide")}${unlit("tall")}</div></div>
        <div class="hero__words"><h1><span class="hero__event">${say(event.name)}<span class="hidden">: </span></span><span class="hero__title">${say(event.title)}</span></h1>
          <div class="hero__row"><p class="hero__facts"><span class="hero__date">${say(event.date)}</span> <span class="credit"><i>Directed by</i> ${say(event.directedBy)}</span></p>
          <p class="hero__buttons">${button("spirit-week.html", "Spirit Week")}${button("booths.html", "Booths", "button--red")}</p></div></div></section>
      <section class="countdown" aria-label="Countdown">${marquee(`<div id="clock"></div>`, "marquee--clock")}</section>
      <section class="carpet"><div class="carpet__words"><h2>${say(week.title)}</h2><p class="carpet__dates">${say(week.dates)}</p><p>${say(h.spiritWeekText)}</p></div>
        <div class="strip"><ul class="strip__frames" style="--longest:${longest}">${days.map(d => { const L = dayLabel(d.date) || { weekday: "", date: "", number: "" }; return `
          <li${d.date === taiwanDate(now()) ? " data-today" : ""} style="--day:${escapeHtml(d.color)}"><a href="spirit-week.html#day-${L.number}"><img src="${link(d.photo)}" alt="" loading="lazy"><span class="strip__day">${L.weekday} <b>${L.date}</b></span><span class="strip__theme">${say(d.theme)}</span></a></li>`; }).join("")}</ul></div>
        <p class="carpet__more">${button("spirit-week.html", "See what to wear")}</p></section>
      <section class="lobby"><div class="lobby__words"><h2>${say(h.nextTitle)}</h2><p>${say(h.nextText)}</p></div>
        <div class="cases cases--five">${next.map(([id, art]) => posterCase({ tag: "a", href: id + ".html", art, light: ready[id] ? "Now showing" : SOON, title: say(part(id).title) || id, text: say(h[id]) })).join("")}</div></section>`;
  }

  function startClock() {
    const box = document.getElementById("clock");
    if (!box) return;
    const target = parseTaiwanTime(event.countdownTo);
    const digits = n => [...String(n).padStart(2, "0")].map(d => `<b>${d}</b>`).join("");
    const units = [["days", "Days"], ["hours", "Hours"], ["minutes", "Min"], ["seconds", "Sec"]];
    let shown = "";
    const draw = () => {
      const c = target === null ? { phase: "unknown" } : countdown(target, now());
      if (c.phase !== shown) {
        shown = c.phase;
        box.className = "clock clock--" + c.phase;
        box.innerHTML = c.phase === "before"
          ? `<p class="clock__label">${say(event.countdownLabel)}</p><div class="clock__units" role="timer">${units.map(([id, name]) => `<p class="unit"><span class="unit__digits" data-unit="${id}"></span><span class="unit__name">${name}</span></p>`).join("")}</div>`
          : `<p class="clock__message">${say(c.phase === "today" ? event.countdownOnTheDay : c.phase === "after" ? event.countdownAfterwards : event.date)}</p>`;
      }
      if (c.phase === "before") units.forEach(([id]) => { const el = box.querySelector(`[data-unit="${id}"]`), html = digits(c[id]); if (el.innerHTML !== html) el.innerHTML = html; });
    };
    draw();
    if (target !== null) setInterval(draw, 1000);
  }

  // The sign switches on letter by letter once its picture has arrived
  function lightTheSign() {
    const scene = document.querySelector(".scene"), photo = document.querySelector(".scene__photo");
    if (!scene) return;
    const on = () => scene.classList.add("is-lit");
    photo.decode ? photo.decode().then(on, on) : on();
    setTimeout(on, 4000);
  }

  /* ---------- Info: silent-film title cards ---------- */
  function info() {
    const s = part("info");
    const corner = '<i class="corner" aria-hidden="true"></i>'.repeat(4);
    return pageSign(s) + `<section class="curtain"><div class="title-cards">${listOf(s.cards).map(c => {
      const points = filled(c.points), soon = isBlank(c.text) && !points.length;
      return `<article class="title-card"${soon ? " data-soon" : ""}>${corner}<h2>${say(c.title || pageName)}</h2>${soon ? `<p class="soon">${SOON}</p><p>${say(soonWords.info)}</p>` : `${isBlank(c.text) ? "" : `<p>${say(c.text)}</p>`}${points.length ? `<ul>${points.map(p => `<li>${say(p)}</li>`).join("")}</ul>` : ""}`}</article>`;
    }).join("")}</div></section>`;
  }

  /* ---------- Spirit Week: one long strip of film ---------- */
  function spiritWeek() {
    const s = part("spiritWeek"), days = filled(s.days).map(d => ({ ...d, label: dayLabel(d.date) || { weekday: "", date: "", number: "" } })), today = taiwanDate(now());
    const colors = d => `--day:${escapeHtml(d.color)};--on-day:${textOn(d.color)}`;
    return pageSign(s, s.dates) + `
      <div class="film"><div class="film__days"><nav class="day-tabs" aria-label="Days"><ul style="--n:${days.length}">${days.map(d => `<li><a href="#day-${d.label.number}" style="${colors(d)}"><b>${d.label.weekday}</b> <span>${d.date === today ? "Today" : d.label.number}</span></a></li>`).join("")}</ul></nav>${days.map(d => `
        <article class="day" id="day-${d.label.number}" data-day="${escapeHtml(d.date)}"${d.date === today ? " data-today" : ""} style="${colors(d)}">
          <div class="day__still"><img src="${link(d.photo)}" alt="${escapeHtml(d.photoDescription)}" loading="lazy">
            <p class="day__date"><b>${d.label.weekday}</b> <span>${d.label.date}</span>${d.date === today ? ' <em>Today</em>' : ""}</p>
            <div class="day__headline"><h2>${say(d.theme)}</h2><p>${say(d.tagline)}</p></div></div>
          <div class="day__notes"><div><h3>What to wear</h3><p>${say(d.whatToWear)}</p></div><div><h3>The vibe</h3><p>${say(d.theVibe)}</p></div>
            <div><h3>${say(d.tagsTitle)}</h3><ul class="tags">${filled(d.tags).map(t => `<li>${say(t)}</li>`).join("")}</ul></div></div>
        </article>`).join("")}</div>
        <section class="finale"><img src="images/ferris-wheel.webp" alt="" loading="lazy"><div><p>${say(event.date)}</p><h2>${say(event.title)}</h2><div class="finale__buttons">${button("booths.html", "Booths")}${button("schedule.html", "Schedule", "button--red")}</div></div></section>
      </div>`;
  }

  // Highlight the day being read while scrolling
  function followDays() {
    const links = [...document.querySelectorAll(".day-tabs a")];
    if (!links.length || !("IntersectionObserver" in window)) return;
    const seen = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.getAttribute("href") === "#" + e.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
    }), { rootMargin: "-35% 0px -60% 0px" });
    document.querySelectorAll(".day").forEach(d => seen.observe(d));
  }

  /* ---------- Schedule: the clapperboard ---------- */
  function schedule() {
    const s = part("schedule"), items = filled(s.items);
    return pageSign(s) + `<section class="call"><article class="slate"${items.length ? "" : " data-soon"}>
        <div class="slate__sticks" aria-hidden="true"><i></i><i></i></div>
        <dl class="slate__facts"><div><dt>Production</dt><dd>${say(event.name)}: ${say(event.title)}</dd></div><div><dt>Director</dt><dd>${say(event.directedBy)}</dd></div><div><dt>Date</dt><dd>${say(event.date)}</dd></div></dl>
        ${items.length ? "" : `<div class="slate__soon"><p class="soon">${SOON}</p><p>${say(soonWords.schedule)}</p></div>`}</article>
      ${items.length ? `<ol class="running-order">${items.map(i => `<li><p class="running-order__time">${say(i.time)}</p><div><h2>${say(i.what)}</h2>${isBlank(i.details) ? "" : `<p>${say(i.details)}</p>`}</div>${isBlank(i.where) ? "" : `<p class="running-order__place">${say(i.where)}</p>`}</li>`).join("")}</ol>` : ""}</section>`;
  }

  /* ---------- Raffle: two big tickets ---------- */
  function raffle() {
    const s = part("raffle"), prizes = filled(s.prizes), steps = filled(s.howToEnter);
    const ticket = (kind, title, body, note) => `<article class="ticket ticket--${kind}"${body ? "" : " data-soon"}><p class="ticket__stub" aria-hidden="true"><span>Raffle</span><svg viewBox="0 0 40 40"><path d="${Art.starPath(20, 21, 19)}" fill="currentColor"/></svg></p>
      <div class="ticket__main"><h2>${title}</h2>${body || `<p class="soon">${SOON}</p><p>${say(note)}</p>`}</div></article>`;
    return pageSign(s) + `<section class="tickets">
      ${ticket("gold", "Prizes", prizes.length && `<ul>${prizes.map(p => `<li><b>${say(p.prize)}</b>${isBlank(p.details) ? "" : `<span>${say(p.details)}</span>`}</li>`).join("")}</ul>`, soonWords.prizes)}
      ${ticket("red", "How to enter", steps.length && `<ol>${steps.map(t => `<li>${say(t)}</li>`).join("")}</ol>`, soonWords.howToEnter)}</section>`;
  }

  /* ---------- Booths: the poster wall ---------- */
  function booths() {
    const s = part("booths");
    return pageSign(s) + `<section class="lobby"><div class="cases">${listOf(s.list).map((b, i) => isBlank({ name: b.name, sells: b.sells })
      ? posterCase({ art: i, light: SOON, soon: true, label: `Booth ${i + 1}: ${SOON}` })
      : posterCase({ art: i, photo: b.photo, light: say(b.sells) || "Booth", title: say(b.name || b.sells), text: say(b.about) })).join("")}</div></section>`;
  }

  /* ---------- Speakers: the walk of fame ---------- */
  function speakers() {
    const s = part("speakers"), tile = Art.walkOfFame();
    return pageSign(s) + `<section class="walk"><div class="walk__stars">${listOf(s.list).map(p => isBlank(p.name)
      ? `<article class="star" data-soon><div class="star__tile">${tile}<p class="star__name">${SOON}</p></div></article>`
      : `<article class="star"><div class="star__tile">${tile}<h2 class="star__name">${say(p.name)}</h2></div>${isBlank(p.role) ? "" : `<p class="star__role">${say(p.role)}</p>`}${isBlank(p.about) ? "" : `<p>${say(p.about)}</p>`}</article>`).join("")}</div></section>`;
  }

  /* ---------- Contacts: the box office ---------- */
  function contacts() {
    const s = part("contacts"), g = s.studentGovernment || {}, soon = isBlank(g);
    const row = (name, value) => value ? `<div><dt>${name}</dt><dd>${value}</dd></div>` : "";
    const out = (url, label) => safeUrl(url) ? `<a href="${link(url)}">${label}</a>` : "";
    const plain = url => escapeHtml(String(url || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""));
    const social = (id, name) => safeUrl(s[id]) ? `<li><a href="${link(s[id])}">${Art.icons[id]}<span>${name}<small>${escapeHtml(handle(s[id]))}</small></span></a></li>` : "";
    return pageSign(s) + `<section class="box-office">
      <div class="desk"><h2>${say(s.school)}</h2>${isBlank(s.tel) ? "" : `<a class="desk__phone" href="${escapeHtml(telLink(s.tel))}"><span>Tel</span>${escapeHtml(s.tel)}</a>`}
        <dl>${row("Address", isBlank(s.address) ? "" : `${say(s.address)} <a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(s.school + ", " + s.address)}">Open in Google Maps</a>`)}${row("Office hours", say(s.officeHours))}${row("Fax", escapeHtml(s.fax))}${row("Website", out(s.website, plain(s.website)))}${row("Contact page", out(s.contactPage, plain(s.contactPage)))}</dl></div>
      <div class="side"><article class="window"${soon ? " data-soon" : ""}><h2>${say(event.directedBy) || "Student Government"}</h2><div class="window__glass">${soon ? `<p class="soon">${SOON}</p><p>${say(soonWords.studentGovernment)}</p>`
        : `${isBlank(g.name) ? "" : `<p class="soon">${say(g.name)}</p>`}${isBlank(g.email) ? "" : `<p><a href="mailto:${escapeHtml(g.email.trim())}">${escapeHtml(g.email)}</a></p>`}${safeUrl(g.instagram) ? `<p><a href="${link(g.instagram)}">Instagram ${escapeHtml(handle(g.instagram))}</a></p>` : ""}`}</div></article>
        <ul class="social">${social("instagram", "Instagram")}${social("facebook", "Facebook")}${social("youtube", "YouTube")}</ul></div></section>`;
  }

  // Shrink a long name until it fits inside its star
  function fitNames() {
    document.querySelectorAll(".star__name").forEach(name => {
      for (let size = 11.4; size >= 4; size -= 0.4) {
        name.style.fontSize = size + "cqw";
        if (name.scrollWidth <= name.clientWidth && name.scrollHeight <= name.clientHeight) break;
      }
    });
  }

  // A photo that can't be found (not uploaded yet, or its name is misspelled) never shows as a broken picture
  document.addEventListener("error", e => {
    const img = e.target;
    if (img.tagName !== "IMG") return;
    if (img.dataset.art) img.outerHTML = Art.poster(Number(img.dataset.art)); else img.style.visibility = "hidden";
  }, true);

  /* ---------- Put the page together ---------- */
  const builders = { index: home, info, "spirit-week": spiritWeek, schedule, raffle, booths, speakers, contacts };
  let body;
  try { body = builders[page](); }
  catch (error) { console.error(error); body = `<div class="entrance">${theatre}${marquee(`<h1 class="marquee__title">${SOON}</h1>`)}</div>`; }
  document.body.insertAdjacentHTML("afterbegin", menu() + `<main id="main" tabindex="-1">${body}</main>` + footer());

  document.title = [page === "index" ? "" : pageName, `${event.name}: ${event.title}`].filter(Boolean).join(" | ");
  startClock(); lightTheSign(); followDays(); fitNames();
  document.fonts?.ready.then(fitNames);
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();

  // On phones the strip is longer than the screen, so it starts with this page's frame in the middle.
  // Moving along it with the keyboard brings each frame to the middle too.
  const reel = document.querySelector(".reel"), frame = reel.querySelector("[aria-current]");
  const centre = (a = frame) => { if (a) reel.scrollLeft = a.offsetLeft - (reel.clientWidth - a.offsetWidth) / 2; };
  let width = innerWidth;
  addEventListener("resize", () => { if (innerWidth !== width) { width = innerWidth; centre(); } });
  reel.addEventListener("focusin", e => { if (e.target.matches(":focus-visible")) centre(e.target); });
  centre();
})();
