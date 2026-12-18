/* Builds every page from content.js. You never need to edit this file. */
(() => {
  const { isBlank, filled, escapeHtml, curly, whole, parseTaiwanTime, taiwanDate, countdown, dayLabel, textOn, telLink, handle, safeUrl, typoHint } = Helpers;
  const page = document.body.dataset.page;
  const MENU = [["index", "Home", "sign"], ["info", "Info", "camera"], ["spirit-week", "Spirit Week", "star"], ["schedule", "Schedule", "clapper"], ["raffle", "Raffle", "ticket"], ["booths", "Booths", "tent"], ["food", "Food", "truck"], ["help", "Help", "hands"], ["contacts", "Contacts", "phone"]];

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
      <nav class="reel" aria-label="Main menu"><ul style="--n:${MENU.length};--at:${MENU.findIndex(m => m[0] === page)}">${MENU.map(([id, label, art]) => `<li><a href="${id}.html"${id === page ? ' aria-current="page"' : ""}>${Art.frame(art, colors)}<span>${label}</span></a></li>`).join("")}</ul></nav>`;
  }

  // A photographer who asks for a credit gets it on the pages that show the photo
  const credits = () => !["index", "spirit-week"].includes(page) ? "" : filled(part("spiritWeek").days).map(d => d.photoCredit || {}).filter(c => !isBlank(c.text)).map(c => {
    const linked = (text, url) => safeUrl(url) ? `<a href="${link(url)}">${say(text)}</a>` : say(text);
    return `<span>${[linked(c.text, c.link), isBlank(c.license) ? "" : linked(String(c.license).replace(/ /g, "\u00a0"), c.licenseLink), say(c.changes)].filter(Boolean).join(", ")}</span>`;
  }).join("");

  function footer() {
    return `<footer class="footer"><div class="ropes" aria-hidden="true"></div>
      <p class="billing"><span><b>${say(event.school)}</b> <i>presents</i></span> <span><b>${say(event.name)}</b> <b class="billing__title">${say(event.title)}</b></span> <span><i>directed by</i> <b>${say(event.directedBy)}</b></span> <span><i>starring</i> <b>${say(event.audience)}</b></span>${isBlank(event.websiteBy) ? "" : ` <span><i>website by</i> <b>${say(event.websiteBy)}</b></span>`}</p>
      <p class="footer__date">${say(event.date)}</p>
      <p class="footer__small"><a href="contacts.html">${say(part("contacts").title) || "Contacts"}</a><span>Photos: Pexels</span>${credits()}</p></footer>`;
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

  // A poster case from a cinema lobby
  const posterCase = ({ tag = "article", href, light, art, title, text, more = "" }) => `<${tag} class="case"${href ? ` href="${href}"` : ""}>
      <p class="case__light">${light}</p><div class="case__poster">${art}</div>
      <div class="case__words"><h3 class="case__title">${title}</h3>${text ? `<p>${text}</p>` : ""}${more}</div></${tag}>`;

  // "picture" in content.js is the name of a drawing, or a photo like "images/popcorn.jpg"
  const picture = name => /[./]/.test(name || "") ? `<img src="${link(name)}" alt="" loading="lazy" data-backup="star">` : Art.motif(String(name || "star").trim());

  // The event details, set like film credits. They are on the red carpet at home and come first on the Info page.
  const corners = '<i class="corner" aria-hidden="true"></i>'.repeat(4);
  function details() {
    const d = part("details");
    return `<article class="title-card title-card--details" data-part="details">${corners}<h2>${say(d.title) || "Event details"}</h2>${isBlank(d.note) ? "" : `<p class="stamp">${say(d.note)}</p>`}
      <dl>${listOf(d.list).map(f => `<div><dt>${say(f.label)}</dt><dd>${say(whole(f.text)) || SOON}</dd></div>`).join("")}</dl></article>`;
  }

  // Times or dates on the left, what happens on the right
  const runningOrder = (items, kind = "") => `<ol class="running-order ${kind}">${items.map(i => `<li><p class="running-order__time">${say(i.time)}</p><div><h3>${say(i.what)}</h3>${isBlank(i.details) ? "" : `<p>${say(i.details)}</p>`}</div>${isBlank(i.where) ? "" : `<p class="running-order__place">${say(i.where)}</p>`}</li>`).join("")}</ol>`;

  // The ticket window with the person to ask: first on the Contacts page, last on the Help page
  function askWindow() {
    const c = part("contacts").carnival || {}, email = String(c.email || "").trim(), soon = isBlank({ name: c.name, email });
    return `<article class="window" data-part="carnival"${soon ? " data-soon" : ""}><h2>${say(c.title) || "Carnival questions"}</h2><div class="window__glass">${soon ? `<p class="soon">${SOON}</p>`
      : `<div><p class="window__name">${say(c.name)}</p><p>${say(c.role)}</p></div>${email ? `<div><p class="window__email">${escapeHtml(email).replace("@", "<wbr>@")}</p>${button("mailto:" + escapeHtml(email), `Email ${say(c.name) || "us"}`, "button--red")}</div>` : ""}`}</div></article>`;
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
    // A poster says "Now showing" once its page has something on it
    const ready = {
      booths: boothGroups().some(g => g.booths.some(b => !isBlank(b.name))), raffle: !isBlank([part("raffle").numbers, part("raffle").prizes, part("raffle").howToEnter]),
      food: !isBlank([part("food").intro, part("food").text]), schedule: !isBlank(part("schedule").items), help: !isBlank(part("help").ways),
      info: !isBlank((part("details").list || []).map(f => f.text)),
    };
    const next = ["booths", "raffle", "food", "schedule", "help", "info"].map(id => MENU.find(m => m[0] === id));
    return `<section class="hero"><div class="scene"><div class="scene__frame">
          <picture><source media="(max-aspect-ratio: 11/10)" srcset="assets/hero/eaglewood-tall.webp"><img class="scene__photo" src="assets/hero/eaglewood-wide.webp" alt="The giant EAGLEWOOD sign lit up on a hillside at night, above a glowing Ferris wheel" fetchpriority="high"></picture>
          <div class="sky"><i class="beam beam--a"></i><i class="beam beam--b"></i><i class="beam beam--c"></i><i class="beam beam--d"></i></div>
          <svg width="0" height="0" aria-hidden="true"><filter id="unlit" color-interpolation-filters="sRGB"><feComponentTransfer>${["R", "G", "B"].map(c => `<feFunc${c} type="table" tableValues="0 .1 .125 .14 .15 .16"/>`).join("")}</feComponentTransfer></filter></svg>
          ${unlit("wide")}${unlit("tall")}</div></div>
        <div class="hero__words"><h1><span class="hero__event">${say(event.name)}<span class="hidden">: </span></span><span class="hero__title">${say(event.title)}</span></h1>
          <div class="hero__row"><p class="hero__facts"><span class="hero__date">${say(event.date)}</span> <span class="credit"><i>Directed by</i> ${say(event.directedBy)}</span></p>
          <p class="hero__buttons">${button("spirit-week.html", "Spirit Week")}${button("booths.html", "Booths", "button--red")}</p></div></div></section>
      <section class="countdown" aria-label="Countdown">${marquee(`<div id="clock"></div>`, "marquee--clock")}</section>
      <section class="carpet"><div class="carpet__details">${details()}</div><div class="carpet__words"><h2>${say(week.title)}</h2><p class="carpet__dates">${say(week.dates)}</p><p>${say(h.spiritWeekText)}</p></div>
        <div class="strip"><ul class="strip__frames" style="--longest:${longest}">${days.map(d => { const L = dayLabel(d.date) || { weekday: "", date: "", number: "" }; return `
          <li${d.date === taiwanDate(now()) ? " data-today" : ""} style="--day:${escapeHtml(d.color)}"><a href="spirit-week.html#day-${L.number}"><img src="${link(d.photo)}" alt="" loading="lazy"><span class="strip__day">${L.weekday} <b>${L.date}</b></span><span class="strip__theme">${say(d.theme)}</span></a></li>`; }).join("")}</ul></div>
        <p class="carpet__more">${button("spirit-week.html", "See what to wear")}</p></section>
      <section class="lobby"><div class="lobby__words"><h2>${say(h.nextTitle)}</h2><p>${say(h.nextText)}</p></div>
        <div class="cases cases--home">${next.map(([id, name, art]) => posterCase({ tag: "a", href: id + ".html", art: Art.poster(art), light: ready[id] ? "Now showing" : SOON, title: name, text: say(h[id]) })).join("")}</div></section>`;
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
    return pageSign(s) + `<section class="curtain">${details()}<div class="title-cards">${listOf(s.cards).map(c => {
      const points = filled(c.points), soon = isBlank(c.text) && !points.length;
      return `<article class="title-card"${soon ? " data-soon" : ""}>${corners}<h2>${say(c.title || pageName)}</h2>${soon ? `<p class="soon">${SOON}</p><p>${say(soonWords.info)}</p>` : `${isBlank(c.text) ? "" : `<p>${say(c.text)}</p>`}${points.length ? `<ul>${points.map(p => `<li>${say(p)}</li>`).join("")}</ul>` : ""}`}</article>`;
    }).join("")}</div></section>`;
  }

  /* ---------- Spirit Week: one long strip of film ---------- */
  function spiritWeek() {
    const s = part("spiritWeek"), days = filled(s.days).map(d => ({ ...d, label: dayLabel(d.date) || { weekday: "", date: "", number: "" } })), today = taiwanDate(now());
    const colors = d => `--day:${escapeHtml(d.color)};--on-day:${textOn(d.color)}`;
    // A title with a very long word (DOPPELGÄNGER) gets smaller on phones, so it stays on its card
    const title = d => { const longest = Math.max(...String(d.theme || "").split(/[\s-]+/).map(word => word.length)); return `<h2${longest > 9 ? ` class="is-long" style="--longest:${longest}"` : ""}>${say(d.theme)}</h2>`; };
    return pageSign(s, s.dates) + `
      <div class="film"><div class="film__days"><nav class="day-tabs" aria-label="Days"><ul style="--n:${days.length}">${days.map(d => `<li><a href="#day-${d.label.number}" style="${colors(d)}"><b>${d.label.weekday}</b> <span>${d.date === today ? "Today" : d.label.number}</span></a></li>`).join("")}</ul></nav>${days.map(d => `
        <article class="day" id="day-${d.label.number}" data-day="${escapeHtml(d.date)}"${d.date === today ? " data-today" : ""} style="${colors(d)}">
          <div class="day__still"><img src="${link(d.photo)}" alt="${escapeHtml(d.photoDescription)}" loading="lazy">
            <p class="day__date"><b>${d.label.weekday}</b> <span>${d.label.date}</span>${d.date === today ? ' <em>Today</em>' : ""}</p>
            <div class="day__headline">${title(d)}<p>${say(d.tagline)}</p></div></div>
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
    return pageSign(s, s.label) + `<section class="call"><article class="slate"${items.length ? "" : " data-soon"}>
        <div class="slate__sticks" aria-hidden="true"><i></i><i></i></div>
        <dl class="slate__facts"><div><dt>Production</dt><dd>${say(event.name)}: ${say(event.title)}</dd></div><div><dt>Director</dt><dd>${say(event.directedBy)}</dd></div><div><dt>Date</dt><dd>${say(event.date)}</dd></div></dl>
        ${items.length ? "" : `<div class="slate__soon"><p class="soon">${SOON}</p><p>${say(soonWords.schedule)}</p></div>`}</article>
      ${items.length ? `<h2 class="hidden">Running order</h2>${runningOrder(items)}` : ""}</section>`;
  }

  /* ---------- Raffle: the golden ticket ---------- */
  function raffle() {
    const s = part("raffle"), prizes = filled(s.prizes), steps = filled(s.howToEnter), numbers = filled(s.numbers), money = filled(s.money), dates = filled(s.timeline), boxes = filled(s.boxes);
    const ticket = (kind, inside, soon) => `<article class="ticket ticket--${kind}"${soon ? " data-soon" : ""}><p class="ticket__stub" aria-hidden="true"><span>Raffle</span><svg viewBox="0 0 40 40"><path d="${Art.starPath(20, 21, 19)}" fill="currentColor"/></svg></p><div class="ticket__main">${inside}</div></article>`;
    const coming = note => `<p class="soon">${SOON}</p><p>${say(note)}</p>`;
    return pageSign(s, s.label) + (numbers.length ? `<section class="tickets tickets--first">${ticket("gold", `<ul class="numbers">${numbers.map(n => `<li><b>${say(n.number)}</b> <span>${say(n.label)}</span></li>`).join("")}</ul>`)}</section>` : "")
      + (money.length ? `<section class="lobby" data-part="money"><h2 class="heading">${say(s.moneyTitle)}</h2><div class="cases cases--money">${money.map(m => posterCase({ light: say(m.when), art: picture(m.picture), title: say(m.name), text: say(m.who), more: `<p class="case__amount">${say(m.amount)}</p>` })).join("")}</div></section>` : "")
      + (dates.length ? `<section class="call" data-part="timeline"><h2 class="heading">${say(s.timelineTitle)}</h2>${runningOrder(dates.map(d => ({ ...d, time: d.dates })), "running-order--dates")}</section>` : "")
      + (boxes.length ? `<section class="draw" data-part="boxes"><h2 class="heading">${say(s.boxesTitle)}</h2><div class="boxes">${boxes.map((x, i) => `<article class="prize-box">${Art.slot(i)}<div class="prize-box__front"><h3>${say(x.name)}</h3><p>${say(x.who)}</p></div></article>`).join("")}</div></section>` : "")
      + `<section class="tickets">
      ${ticket("gold", `<h2>${say(s.prizesTitle) || "Prizes"}</h2>${isBlank(s.prizesNote) ? "" : `<p class="ticket__note">${say(s.prizesNote)}</p>`}${prizes.length ? `<ul>${prizes.map(p => `<li><b>${say(p.prize)}</b>${isBlank(p.details) ? "" : `<span>${say(p.details)}</span>`}</li>`).join("")}</ul>` : coming(soonWords.prizes)}`, !prizes.length)}
      ${ticket("red", `<h2>${say(s.howToEnterTitle) || "How to enter"}</h2>${steps.length ? `<ol>${steps.map(t => `<li>${say(t)}</li>`).join("")}</ol>` : coming(soonWords.howToEnter)}`, !steps.length)}
      <p class="more">${helpButton()}</p></section>`;
  }
  const helpButton = () => button("help.html", say(part("help").title) || "Help");

  /* ---------- Booths: a wall of movie tickets ---------- */
  const boothGroups = () => listOf(part("booths").groups).map(g => ({ name: g.name || "Booths", booths: listOf(g.booths) }));
  function booths() {
    const s = part("booths"), groups = boothGroups();
    const pass = b => {
      const soon = isBlank(b.name), words = String(b.ticket || "").trim().split(/\s+/), big = words.pop();
      return `<article class="pass" data-booth="${escapeHtml(b.ticket)}"${soon ? " data-soon" : ""}><p class="pass__stub">${words.length ? `<span>${say(words.join(" "))}</span> ` : ""}<b>${say(big)}</b></p>
        <div class="pass__words">${isBlank(b.by) ? "" : `<p class="pass__by">${say(b.by)}</p>`}<h3>${soon ? SOON : say(b.name)}</h3>${isBlank(b.movie) ? "" : `<p class="pass__movie">${say(s.movieLabel)} ${say(b.movie)}</p>`}${isBlank(b.about) ? "" : `<p>${say(b.about)}</p>`}</div>
        <div class="pass__art">${soon ? Art.motif("") : picture(b.picture)}</div></article>`;
    };
    const choice = (label, show, on) => `<button type="button" data-show="${show}" aria-pressed="${on}">${label}</button>`;
    return pageSign(s) + `<section class="lobby">${groups.length > 1 ? `<div class="roll" data-part="filter" role="group" aria-label="Show">${choice(say(s.showAll) || "All", "", true)}${groups.map((g, i) => choice(say(g.name), i, false)).join("")}</div><p class="hidden" role="status"></p>` : ""}
      ${groups.map((g, i) => `<div class="passes passes--${i % 2 ? "red" : "gold"}" data-group="${i}"><h2 class="hidden">${say(g.name)}</h2>${g.booths.map(pass).join("")}</div>`).join("")}</section>`;
  }

  // The three tickets above the wall choose which booths are up
  function chooseBooths() {
    const roll = document.querySelector(".roll");
    if (!roll) return;
    roll.addEventListener("click", e => {
      const chosen = e.target.closest("button");
      if (!chosen) return;
      roll.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === chosen));
      document.querySelectorAll("[data-group]").forEach(g => { g.hidden = chosen.dataset.show !== "" && chosen.dataset.show !== g.dataset.group; });
      roll.nextElementSibling.textContent = `${chosen.textContent}: ${document.querySelectorAll("[data-group]:not([hidden]) .pass").length} booths`;
    });
  }

  /* ---------- Food: the trucks on a street at night ---------- */
  function food() {
    const s = part("food");
    return pageSign(s) + `<section class="street"><h2 class="heading">${say(s.trucksTitle)}</h2><div class="trucks" data-part="trucks">${listOf(s.trucks).map((t, i) => `<article class="truck" data-truck${isBlank(t.name) ? " data-soon" : ""}><div class="truck__side">${Art.truck(i)}<h3 class="truck__name" data-fit="10">${say(t.name) || SOON}</h3></div>${isBlank(t.sells) ? "" : `<p>${say(t.sells)}</p>`}</article>`).join("")}</div></section>
      <section class="order">${isBlank(s.text) ? "" : `<p>${say(s.text)}</p>`}${helpButton()}</section>`;
  }

  /* ---------- Help: a crew pass for each way to help ---------- */
  function help() {
    const s = part("help"), form = s.form || {};
    const formButton = safeUrl(form.link) ? `<p class="more">${button(link(form.link), say(form.label) || "Open the form")}</p>` : "";
    return pageSign(s) + formButton + `<section class="curtain"><div class="badges" data-part="ways">${listOf(s.ways).map(w => `<article class="badge"${isBlank(w.title) ? " data-soon" : ""}><p class="badge__crew">${say(s.pass) || "Crew"}</p><div class="badge__art">${isBlank(w.title) ? Art.motif("") : picture(w.picture)}</div><div class="badge__words"><h2>${say(w.title) || SOON}</h2>${isBlank(w.details) ? "" : `<p>${say(w.details)}</p>`}</div></article>`).join("")}</div></section>
      <section class="ask">${askWindow()}</section>`;
  }

  /* ---------- Contacts: the box office ---------- */
  function contacts() {
    const s = part("contacts");
    const row = (name, value) => value ? `<div><dt>${name}</dt><dd>${value}</dd></div>` : "";
    const out = (url, label) => safeUrl(url) ? `<a href="${link(url)}">${label}</a>` : "";
    const plain = url => escapeHtml(String(url || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""));
    const social = (id, name) => safeUrl(s[id]) ? `<li><a href="${link(s[id])}">${Art.icons[id]}<span>${name}<small>${escapeHtml(handle(s[id]))}</small></span></a></li>` : "";
    return pageSign(s) + `<section class="box-office">${askWindow()}
      <div class="desk"><h2>${say(s.school)}</h2>${isBlank(s.tel) ? "" : `<a class="desk__phone" href="${escapeHtml(telLink(s.tel))}"><span>Tel</span>${escapeHtml(s.tel)}</a>`}
        <dl>${row("Address", isBlank(s.address) ? "" : `${say(s.address)} <a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(s.school + ", " + s.address)}">Open in Google Maps</a>`)}${row("Office hours", say(s.officeHours))}${row("Fax", escapeHtml(s.fax))}${row("Website", out(s.website, plain(s.website)))}${row("Contact page", out(s.contactPage, plain(s.contactPage)))}</dl></div>
      <ul class="social">${social("instagram", "Instagram")}${social("facebook", "Facebook")}${social("youtube", "YouTube")}</ul></section>`;
  }

  // Shrink a long name until it fits on the sign of its truck. data-fit is the size it starts from.
  function fitNames() {
    document.querySelectorAll("[data-fit]").forEach(name => {
      for (let size = Number(name.dataset.fit); size >= 4; size -= 0.4) {
        name.style.fontSize = size + "cqw";
        if (name.scrollWidth <= name.clientWidth && name.scrollHeight <= name.clientHeight) break;
      }
    });
  }

  // A photo that can't be found (not uploaded yet, or its name is misspelled) never shows as a broken picture
  document.addEventListener("error", e => {
    const img = e.target;
    if (img.tagName !== "IMG") return;
    if (img.dataset.backup) img.outerHTML = Art.motif(img.dataset.backup); else img.style.visibility = "hidden";
  }, true);

  /* ---------- Put the page together ---------- */
  const builders = { index: home, info, "spirit-week": spiritWeek, schedule, raffle, booths, food, help, contacts };
  let body;
  try { body = builders[page](); }
  catch (error) { console.error(error); body = `<div class="entrance">${theatre}${marquee(`<h1 class="marquee__title">${SOON}</h1>`)}</div>`; }
  document.body.insertAdjacentHTML("afterbegin", menu() + `<main id="main" tabindex="-1">${body}</main>` + footer());

  document.title = [page === "index" ? "" : pageName, `${event.name}: ${event.title}`].filter(Boolean).join(" | ");
  startClock(); lightTheSign(); followDays(); chooseBooths(); fitNames();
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
