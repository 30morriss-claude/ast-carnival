/* The drawings on the posters, tickets and icons. You never need to edit this file. */
const Art = (() => {
  const INK = "#0B0806", RED = "#B3151F", DEEP = "#7A0C14", GOLD = "#F0BC4E", AMBER = "#DFA136", CREAM = "#F8E7C4", BULB = "#FFE7A8";
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const at = (cx, cy, r, deg) => { const a = deg * Math.PI / 180; return [(cx + r * Math.cos(a)).toFixed(1), (cy + r * Math.sin(a)).toFixed(1)]; };

  const starPath = (cx, cy, R, r = R * 0.42) =>
    "M" + Array.from({ length: 10 }, (_, i) => at(cx, cy, i % 2 ? r : R, -90 + i * 36).join(" ")).join("L") + "Z";
  const rays = (cx, cy, n, fill, r = 460) =>
    range(n, i => `<path d="M${cx} ${cy}L${at(cx, cy, r, i * 360 / n)}L${at(cx, cy, r, (i + 0.5) * 360 / n)}Z" fill="${fill}"/>`);
  const ticketShape = "M6 0H204a6 6 0 0 1 6 6V42a13 13 0 0 0 0 26V104a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6V68a13 13 0 0 0 0-26V6a6 6 0 0 1 6-6Z";

  const paperTicket = (fill, line) => `<path d="${ticketShape}" fill="${fill}"/><rect x="18" y="12" width="132" height="86" fill="none" stroke="${line}" stroke-width="3"/><path d="M163 8V102" stroke="${line}" stroke-width="3" stroke-dasharray="6 6"/><path d="${starPath(84, 57, 31)}" fill="${line}"/><path d="${starPath(186, 56, 12)}" fill="${line}"/>`;

  // A food truck, 320 wide and 236 tall, standing on the line y = 226. The board on its roof is left empty for a name.
  function truckShape(paint, trim, board) {
    const awning = range(9, k => `<path d="M${52 + k * 17.4} 92h17.4l1.5 26a8.7 8.7 0 0 1-17.4 0Z" fill="${k % 2 ? CREAM : trim}" transform="translate(${(k - 4) * 1.2} 0)"/>`);
    const wheel = x => `<circle cx="${x}" cy="204" r="23" fill="${INK}"/><circle cx="${x}" cy="204" r="11" fill="${CREAM}"/><circle cx="${x}" cy="204" r="4" fill="${INK}"/>`;
    return `<path d="M60 66v18M196 66v18" stroke="${INK}" stroke-width="6"/><rect x="26" y="14" width="204" height="54" rx="6" fill="${board}"/><rect x="26" y="14" width="204" height="54" rx="6" fill="none" stroke="${GOLD}" stroke-width="5"/>
      <path d="M22 82H236V202H22a8 8 0 0 1-8-8V90a8 8 0 0 1 8-8Z" fill="${paint}"/><path d="M236 106h28a14 14 0 0 1 13 9l17 43a22 22 0 0 1 2 9v27a8 8 0 0 1-8 8H236Z" fill="${paint}"/>
      <path d="M246 118h16a8 8 0 0 1 8 5l13 33h-37Z" fill="#BFD6DC"/><path d="M246 118h10l-10 24Z" fill="#E3EFF0"/><path d="M236 106V202" stroke="${INK}" stroke-width="2.500" opacity=".35"/>
      <path d="M14 172H296v10H14Z" fill="${trim}"/><rect x="56" y="104" width="144" height="54" fill="#FFCF75"/><path d="M56 104h144v12H56Z" fill="${INK}" opacity=".35"/>
      <path d="M72 158v-16a9 9 0 0 1 18 0v16ZM164 158v-20h22v20Z" fill="#9A5A1E"/><path d="M168 138l3-12h8l3 12Z" fill="${RED}"/><rect x="48" y="156" width="160" height="9" rx="2" fill="${CREAM}"/>${awning}
      <path d="M8 192h300v10H8Z" fill="${INK}"/><circle cx="291" cy="178" r="6" fill="${BULB}"/>${wheel(70)}${wheel(246)}`;
  }

  let clips = 0;
  const posters = {
    tent() {
      const w = 28.5, x0 = 36, x = k => x0 + k * w, bend = k => 150 + (x(k) - 150) * 0.4;
      return `<rect width="300" height="400" fill="#1C0E0C"/>${rays(150, 214, 15, "#2C1613")}
        <path d="M150 84V44" stroke="${GOLD}" stroke-width="4"/><path d="M151 44c14-9 24 8 40 0v22c-16 8-26-9-40 0Z" fill="${RED}"/>
        ${range(8, k => `<rect x="${52 + k * 24.5}" y="224" width="24.6" height="122" fill="${k % 2 ? "#D9C49B" : "#8E1019"}"/>`)}
        <path d="M150 232L112 346H188Z" fill="#2A0F0B"/><path d="M150 250L128 346H172Z" fill="#FFCF75"/>
        ${range(8, k => `<path d="M150 82Q${bend(k)} 158 ${x(k)} 214H${x(k + 1)}Q${bend(k + 1)} 158 150 82Z" fill="${k % 2 ? CREAM : RED}"/>`)}
        ${range(8, k => `<path d="M${x(k)} 212h${w}v15a${w / 2} ${w / 2} 0 0 1-${w} 0Z" fill="${k % 2 ? RED : CREAM}"/>`)}
        ${range(9, k => `<circle cx="${x(k)}" cy="213" r="4.2" fill="${BULB}"/>`)}
        <path d="M0 346H300V400H0Z" fill="${INK}"/><path d="M128 346H172L214 400H86Z" fill="${RED}"/>`;
    },
    ticket() {
      return `<rect width="300" height="400" fill="#E4A83B"/>${rays(150, 196, 18, "#D99B2B")}
        <g transform="translate(62 222) rotate(17)">${paperTicket(INK, GOLD)}</g><g transform="translate(34 134) rotate(-13)">${paperTicket(RED, CREAM)}</g>`;
    },
    clapper() {
      const id = "stick" + ++clips;
      const stripes = (y, n) => range(n, i => `<path d="M${62 + i * 44} ${y}h22l-16 30h-22Z" fill="${CREAM}"/>`);
      return `<rect width="300" height="400" fill="#F3DDB0"/>${rays(150, 210, 18, "#EDD29A")}
        <g transform="rotate(-5 150 220)"><rect x="46" y="186" width="208" height="150" rx="8" fill="${INK}"/><clipPath id="${id}a"><rect x="46" y="158" width="208" height="30"/></clipPath><rect x="46" y="158" width="208" height="30" fill="${INK}"/><g clip-path="url(#${id}a)">${stripes(158, 6)}</g>
        <path d="M62 232H238M62 284H238M128 284V322M190 284V322" stroke="${CREAM}" stroke-width="3"/><path d="${starPath(84, 209, 12)}" fill="${GOLD}"/><path d="M106 209H226" stroke="${GOLD}" stroke-width="5"/><path d="M66 258H180" stroke="${CREAM}" stroke-width="5" opacity=".5"/>
        <g transform="rotate(-21 54 156)"><clipPath id="${id}b"><rect x="46" y="124" width="208" height="30"/></clipPath><rect x="46" y="124" width="208" height="30" fill="${RED}"/><g clip-path="url(#${id}b)">${stripes(124, 6)}</g></g><circle cx="57" cy="163" r="7" fill="${GOLD}"/></g>`;
    },
    camera() {
      const spool = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x}" cy="${y}" r="${r - 8}" fill="none" stroke="${GOLD}" stroke-width="4"/>${range(3, i => { const [a, b] = at(x, y, r * 0.48, -90 + i * 120); return `<circle cx="${a}" cy="${b}" r="${r * 0.17}" fill="${GOLD}"/>`; })}<circle cx="${x}" cy="${y}" r="4" fill="${GOLD}"/>`;
      return `<rect width="300" height="400" fill="${RED}"/>${rays(120, 230, 16, "#A5121C")}<path d="M236 196L300 150V312L236 266Z" fill="${BULB}" opacity=".85"/>
        <path d="M134 270L84 392M134 270L190 392M134 270L138 396" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>${spool(96, 146, 52)}${spool(184, 156, 40)}
        <rect x="62" y="190" width="148" height="86" rx="9" fill="${INK}"/><path d="M208 212h14l16-18v76l-16-18h-14Z" fill="${INK}"/><rect x="78" y="208" width="62" height="38" rx="4" fill="${DEEP}"/><path d="${starPath(109, 228, 14)}" fill="${GOLD}"/><circle cx="178" cy="233" r="19" fill="none" stroke="${GOLD}" stroke-width="5"/>`;
    },
    sign() {
      const shapes = { E: "M17 0H0V40H17M0 20H13", A: "M0 43V9L5 0H12L17 9V43M0 25H17", G: "M17 9L12 0H5L0 7V33L5 40H17V21H9", L: "M0-3V40H15", W: "M0-3L5 38L12 10L19 38L24-3", O: "M5 0H12L17 7V33L12 40H5L0 33V7Z", D: "M0 0H11L17 7V33L11 40H0Z" };
      const letters = [["E", 18, 196], ["A", 47, 200], ["G", 77, 191], ["L", 107, 183], ["E", 133, 175], ["W", 162, 174], ["O", 199, 182], ["O", 229, 183], ["D", 259, 188]];
      return `<path d="M-300 176Q150 60 600 176V500H-300Z" fill="#5A4330" opacity=".55"/>
        ${[[58, 24], [96, 112], [204, 180], [246, 284]].map(([x, to]) => `<path d="M${x} 220L${to - 20} 60H${to + 20}Z" fill="#FFE9B5" opacity=".34"/>`).join("")}
        ${range(14, i => `<circle cx="${(i * 67 + 21) % 300}" cy="${70 + (i * 37) % 62}" r="${1.3 + (i % 3) * 0.5}" fill="${CREAM}" opacity=".8"/>`)}
        <path d="M-300 262C-120 250 40 146 148 143C260 146 420 240 600 262V500H-300Z" fill="#2A2D12"/>
        <path d="M-300 300Q150 190 600 300V500H-300Z" fill="#15130A"/>
        <g transform="translate(150 206) scale(.93) translate(-148 -206)">${letters.map(([l, x, y]) => `<path d="${shapes[l]}" transform="translate(${x + 2} ${y + 3})" fill="none" stroke="#6B5327" stroke-width="8"/><path d="${shapes[l]}" transform="translate(${x} ${y})" fill="none" stroke="#FFF6E0" stroke-width="8"/>`).join("")}</g>`;
    },
    truck() {
      return `<rect width="300" height="400" fill="#14324A"/>${rays(150, 210, 18, "#1A3C57")}<path d="M-300 306H600V500H-300Z" fill="#0B141C"/><path d="M-300 352H600" stroke="${GOLD}" stroke-width="6" stroke-dasharray="34 26" opacity=".85"/>
        <path d="M-60 84Q45 122 150 84Q255 122 360 84" fill="none" stroke="${CREAM}" stroke-width="2.500" opacity=".6"/>${range(15, i => { const x = -32 + i * 26, t = ((x + 60) % 210) / 210, y = 84 + 76 * t * (1 - t); return `<circle cx="${x}" cy="${y + 5}" r="4.500" fill="${BULB}"/>`; })}
        <g transform="translate(18 121) scale(.83)">${truckShape(RED, GOLD, INK)}<path d="${starPath(128, 42, 19)}M54 35h36v5H54ZM54 45h36v5H54ZM166 35h36v5H166ZM166 45h36v5H166Z" fill="${GOLD}"/></g>`;
    },
    hands() {
      // Raised hands: everyone who wants to help
      const hand = (x, y, size, fill, sleeve, inside = "") => `<g transform="translate(${x} ${y}) scale(${size})"><path d="M-27 2a8 8 0 0 1 16 0V40H-27ZM-10-14a8 8 0 0 1 16 0V40H-10ZM7-8a8 8 0 0 1 16 0V40H7ZM24 8a7.500 7.500 0 0 1 15 0V48H24Z" fill="${fill}"/><path d="M-27 34H39V66a26 26 0 0 1-12 21V112H-13V90C-27 80-40 64-50 48a7.800 7.800 0 0 1 12-10l11 12Z" fill="${fill}"/><path d="M-11 34v12M6 30v14M23.500 34v12" stroke="${INK}" stroke-width="1.800" opacity=".3"/><path d="M-21 108H35V330H-21Z" fill="${sleeve}"/><path d="M-25 104H39V122H-25Z" fill="${CREAM}"/>${inside}</g>`;
      return `<rect width="300" height="400" fill="#F3DDB0"/>${rays(150, 250, 18, "#EDD29A")}${hand(62, 178, 0.95, AMBER, INK)}${hand(236, 172, 0.95, AMBER, DEEP)}
        ${hand(146, 118, 1.3, RED, INK, `<path d="${starPath(6, 62, 19)}" fill="${CREAM}"/>`)}`;
    },
    star() {
      return `<path d="${starPath(150, 188, 84)}" fill="${INK}"/><path d="${starPath(150, 188, 58)}" fill="${CREAM}"/>`;
    },
    phone() {
      return `<rect width="300" height="400" fill="${RED}"/>${rays(150, 196, 18, "#A5121C")}
        <path d="M122 160h56l58 98a16 16 0 0 1-14 24H78a16 16 0 0 1-14-24Z" fill="${CREAM}"/><path d="M70 264H230l6 10a6 6 0 0 1-6 8H70a6 6 0 0 1-6-8Z" fill="#D9C49B"/>
        <path d="M52 160c0-42 44-60 98-60s98 18 98 60v10a10 10 0 0 1-10 10h-38a10 10 0 0 1-10-10v-12c0-8-16-12-40-12s-40 4-40 12v12a10 10 0 0 1-10 10H62a10 10 0 0 1-10-10Z" fill="${INK}"/>
        <circle cx="150" cy="222" r="40" fill="${INK}"/>${range(9, i => { const [x, y] = at(150, 222, 27, -60 + i * 33); return `<circle cx="${x}" cy="${y}" r="5.4" fill="${CREAM}"/>`; })}<circle cx="150" cy="222" r="12" fill="${GOLD}"/>`;
    },
  };

  // The little pictures in the film-strip menu: which part of the drawing has to be seen whole, and the colour around it
  const shots = {
    sign: ["14 148 272 104", "#18223F"], camera: ["36 86 226 196", RED], star: ["60 98 180 166"], clapper: ["40 42 220 252", "#F3DDB0"],
    truck: ["22 120 256 196", "#14324A"], hands: ["2 80 296 244", "#F3DDB0"],
    ticket: ["24 80 256 232", "#E4A83B"], tent: ["28 60 244 236", "#1C0E0C"], phone: ["42 92 216 196", RED],
  };
  function frame(name, colors) {
    const [view, color] = shots[name], list = colors && colors.length ? colors : [GOLD, RED];
    const back = color || `linear-gradient(90deg,${list.map((c, i) => `${c} 0 ${100 * (i + 1) / list.length}%`).join()})`;
    return `<i class="shot" style="background:${back}" aria-hidden="true"><svg viewBox="${view}" focusable="false">${posters[name]()}</svg></i>`;
  }

  // The small drawings on the booth tickets, the crew passes and the raffle page: [background, rays, drawing], 100 wide and 100 tall.
  // Their names are the words for "picture" in content.js.
  const NIGHT = "#141C33", heart = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 9C-14-1-10-13-4.500-11.500-1.500-11 0-8 0-7 0-8 1.500-11 4.500-11.500 10-13 14-1 0 9Z" fill="${RED}"/>`;
  const crop = (name, size) => { const [x, y, w, h] = shots[name][0].split(" ").map(Number), k = size / Math.max(w, h); return `<g transform="translate(${50 - (x + w / 2) * k} ${50 - (y + h / 2) * k}) scale(${k})">${posters[name]()}</g>`; };
  const motifs = {
    fossil: ["#5B3A21", "#664327", () => range(62, i => { const k = Math.exp(-i * 0.0335), [x, y] = at(51, 52, 25 * k, 62 + i * 17); return `<circle cx="${x}" cy="${y}" r="${(12.6 * k).toFixed(1)}" fill="${i % 2 ? "#E9CF9F" : CREAM}" stroke="#8A5F38" stroke-width="${(1.5 * k + 0.2).toFixed(2)}"/>`; })],
    fish: ["#12405A", "#174A66", () => `<path d="M24-90V30a9 9 0 0 0 18 0V26" fill="none" stroke="${CREAM}" stroke-width="3.200" stroke-linecap="round"/><path d="M42 24l-6 8" stroke="${CREAM}" stroke-width="3.200" stroke-linecap="round"/>
      <path d="M16 63C24 46 48 41 66 57C74 48 82 44 90 43C85 55 85 70 91 82C82 80 74 75 66 67C48 84 25 80 16 63Z" fill="${GOLD}"/><path d="M42 48C46 37 56 34 64 37C61 42 59 46 59 51Z" fill="${AMBER}"/><path d="M40 78C42 86 50 90 57 88C55 83 54 80 55 75Z" fill="${AMBER}"/><path d="M41 52q8 11 0 22M52 52q7 10 0 20" fill="none" stroke="${AMBER}" stroke-width="2.600" stroke-linecap="round"/><circle cx="29" cy="60" r="3.400" fill="${INK}"/>
      <circle cx="10" cy="46" r="3" fill="none" stroke="${CREAM}" stroke-width="1.600"/><circle cx="15" cy="35" r="2" fill="none" stroke="${CREAM}" stroke-width="1.600"/>`],
    hoop: [RED, "#A5121C", () => `<rect x="18" y="4" width="64" height="38" rx="2" fill="${CREAM}"/><rect x="39" y="15" width="22" height="18" fill="none" stroke="${RED}" stroke-width="2.600"/><path d="M33 41L40 62M42 41L46 62M50 41V62M58 41L54 62M67 41L60 62M35 49H65M38 57H62" stroke="${CREAM}" stroke-width="1.600"/><path d="M30 40H70" stroke="${INK}" stroke-width="4.500" stroke-linecap="round"/>
      <circle cx="66" cy="72" r="21" fill="${AMBER}"/><path d="M45 72H87M66 51V93M52 56.500q11 15.500 0 31M80 56.500q-11 15.500 0 31" fill="none" stroke="${INK}" stroke-width="2.400"/><circle cx="66" cy="72" r="21" fill="none" stroke="${INK}" stroke-width="2.400"/>`],
    lantern: [NIGHT, "", () => { const lamp = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0-60V-20" stroke="${GOLD}" stroke-width="1.600"/><ellipse rx="23" ry="18" fill="#D22733"/><ellipse rx="14" ry="18" fill="none" stroke="#F0626A" stroke-width="1.500"/><ellipse rx="5" ry="18" fill="none" stroke="#F0626A" stroke-width="1.500"/><path d="M-10-21H10v5H-10ZM-10 16H10v5H-10Z" fill="${GOLD}"/><path d="M-4 21v13M0 21v17M4 21v13" stroke="${GOLD}" stroke-width="1.800"/></g>`;
      return `${range(14, i => `<circle cx="${(i * 37 + 9) % 130 - 15}" cy="${(i * 29 + 6) % 120 - 10}" r="${0.8 + (i % 3) * 0.3}" fill="${CREAM}" opacity=".7"/>`)}<circle cx="50" cy="50" r="46" fill="#F0623E" opacity=".14"/>${lamp(13, 30, 0.6)}${lamp(88, 25, 0.6)}${lamp(50, 49, 1.2)}`; }],
    cocoa: ["#E4A83B", "#D99B2B", () => `<path d="M36 26c-7-8 7-11 0-20M51 26c-7-8 7-11 0-20" fill="none" stroke="${CREAM}" stroke-width="4" stroke-linecap="round"/><path d="M68 48h7a11 11 0 0 1 0 25h-9" fill="none" stroke="${RED}" stroke-width="7"/><path d="M18 40H70V70a18 18 0 0 1-18 18H36A18 18 0 0 1 18 70Z" fill="${RED}"/><ellipse cx="44" cy="40" rx="26" ry="7.500" fill="${CREAM}"/><ellipse cx="44" cy="40.500" rx="22" ry="5.500" fill="#4A2212"/><rect x="32" y="33" width="11" height="8" rx="2.500" fill="#FFF8E6" transform="rotate(-12 37 37)"/><rect x="46" y="34" width="11" height="8" rx="2.500" fill="#FFF8E6" transform="rotate(14 51 38)"/><path d="${starPath(44, 66, 12)}" fill="${CREAM}"/>`],
    letter: [RED, "#A5121C", () => { const wing = `<path d="M26 42C10 40-2 30-8 14C-1 22 4 24 9 25C2 18 0 12 0 4C8 16 22 22 30 34Z" fill="${GOLD}"/><path d="M24 52C12 54 2 50-5 41C4 44 12 43 22 42Z" fill="${AMBER}"/>`;
      return `<g transform="translate(50 52) scale(.88) translate(-50 -48)">${wing}<g transform="translate(100 0) scale(-1 1)">${wing}</g><rect x="18" y="34" width="64" height="46" rx="3" fill="${CREAM}"/><path d="M19 78L43 57M81 78L57 57" stroke="#D3B27E" stroke-width="2.200"/><path d="M19 36L50 62L81 36Z" fill="#FFF8E6" stroke="#D3B27E" stroke-width="2.200" stroke-linejoin="round"/>${heart(50, 62, 1.05)}</g>`; }],
    film: ["#E4A83B", "#D99B2B", () => `<g transform="rotate(-6 50 50)"><path d="M-80 18H180V82H-80Z" fill="${INK}"/>${range(22, i => `<rect x="${-77 + i * 12}" y="22.500" width="6" height="6" rx="1.500" fill="#E4A83B"/><rect x="${-77 + i * 12}" y="71.500" width="6" height="6" rx="1.500" fill="#E4A83B"/>`)}<path d="M-34 33H12V67H-34ZM88 33h46V67H88Z" fill="#6E4B1C"/><rect x="18" y="33" width="64" height="34" fill="#FFF1CF"/><text x="50" y="62.500" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="32" fill="${RED}">?</text></g>`],
    potion: ["#2E1A3E", "#38224A", () => `<path d="M43 14h14V36a27 27 0 1 1-14 0Z" fill="#5A4470"/><path d="M24.500 58C32 52 40 65 50 60S67 53 75.500 58A26 26 0 1 1 24.500 58Z" fill="#7CCB8C"/><circle cx="41" cy="72" r="4.500" fill="#B5E8BC"/><circle cx="55" cy="78" r="3" fill="#B5E8BC"/><circle cx="60" cy="68" r="2.200" fill="#B5E8BC"/><path d="M43 14h14V36a27 27 0 1 1-14 0Z" fill="none" stroke="${CREAM}" stroke-width="3.200" stroke-linejoin="round"/><rect x="39" y="5" width="22" height="10" rx="2.500" fill="${AMBER}"/><path d="M33 54a19 19 0 0 1 8-9" fill="none" stroke="#FFF8E6" stroke-width="3" stroke-linecap="round" opacity=".8"/><path d="${starPath(84, 24, 8)}" fill="${GOLD}"/><path d="${starPath(15, 32, 6)}" fill="${GOLD}"/><path d="${starPath(88, 46, 4)}" fill="${GOLD}"/>`],
    rings: [DEEP, "#86121B", () => { const ring = (x, y, w, half = "") => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * 0.34}" fill="none" stroke="${GOLD}" stroke-width="6"${half}/>`;
      const front = (x, y, w) => `<path d="M${x - w} ${y}a${w} ${w * 0.34} 0 0 0 ${2 * w} 0" fill="none" stroke="${GOLD}" stroke-width="6"/>`;
      return `<ellipse cx="46" cy="84" rx="38" ry="9" fill="${INK}"/>${ring(46, 76, 25)}${ring(46, 65, 21)}<path d="M41 84L43 26a3 3 0 0 1 6 0L51 84Z" fill="${CREAM}"/>${front(46, 76, 25)}${front(46, 65, 21)}<g transform="rotate(-24 70 22)">${ring(70, 22, 19)}</g><path d="M88 42l5 7M94 36l8 4" stroke="${CREAM}" stroke-width="2.600" stroke-linecap="round"/>`; }],
    mahjong: ["#14513B", "#195D45", () => { const tile = (x, y, turn, face) => `<g transform="translate(${x} ${y}) rotate(${turn})"><rect x="-17" y="-21" width="34" height="50" rx="5" fill="#2E9E6B"/><rect x="-17" y="-23" width="34" height="46" rx="5" fill="#FFF8E6"/><rect x="-17" y="-23" width="34" height="46" rx="5" fill="none" stroke="#D3B27E" stroke-width="1"/>${face}</g>`;
      const sign = (text, color) => `<text y="10" text-anchor="middle" font-family="BiauKai,DFKai-SB,KaiTi,'Kaiti TC','Noto Serif TC','PingFang TC','Microsoft JhengHei',serif" font-size="27" font-weight="700" fill="${color}">${text}</text>`;
      return `<g transform="translate(50 50) scale(.9) translate(-50 -50)">${tile(22, 46, -15, sign("發", "#1E7A4E"))}${tile(78, 46, 15, `<rect x="-10.500" y="-16" width="21" height="32" rx="1.500" fill="none" stroke="#2B63A8" stroke-width="2.600"/>`)}${tile(50, 54, 0, sign("中", "#C9202C"))}</g>`; }],
    door: [NIGHT, "#1B2541", () => `<path d="M32 84H68L104 140H-4Z" fill="${BULB}" opacity=".5"/><rect x="24" y="12" width="52" height="74" fill="${GOLD}"/><rect x="31" y="19" width="38" height="67" fill="#FFF8E0"/><path d="M31 19L8 9V95L31 86ZM69 19L92 9V95L69 86Z" fill="${RED}"/><path d="M26 27L13 22V48L26 48ZM26 56L13 57V83L26 79ZM74 27L87 22V48L74 48ZM74 56L87 57V83L74 79Z" fill="${DEEP}"/><circle cx="28.500" cy="53" r="1.800" fill="${GOLD}"/><circle cx="71.500" cy="53" r="1.800" fill="${GOLD}"/><path d="${starPath(50, 45, 12)}" fill="${GOLD}"/>`],
    ticket: ["#E4A83B", "", () => crop("ticket", 96)],
    tent: ["#1C0E0C", "", () => crop("tent", 98)],
    truck: ["#14324A", "", () => crop("truck", 98)],
    star: [RED, "#A5121C", () => `<path d="${starPath(50, 53, 38)}" fill="${GOLD}"/><path d="${starPath(50, 53, 20)}" fill="${CREAM}"/>`],
    mirror: ["#3A0D17", "#45121E", () => `<rect x="14" y="4" width="72" height="80" rx="9" fill="#8A5A20"/><rect x="26" y="16" width="48" height="56" rx="3" fill="#CFDFDF"/><path d="M26 44L54 16H66L26 56Z" fill="#E9F2F0"/>${[26, 42, 58, 74].map(x => `<circle cx="${x}" cy="10" r="4" fill="${BULB}"/><circle cx="${x}" cy="78" r="4" fill="${BULB}"/>`).join("")}${[26, 42, 58].map(y => `<circle cx="20" cy="${y}" r="4" fill="${BULB}"/><circle cx="80" cy="${y}" r="4" fill="${BULB}"/>`).join("")}
      <circle cx="50" cy="47" r="18" fill="${GOLD}"/><circle cx="43" cy="44" r="2.400" fill="${INK}"/><circle cx="57" cy="44" r="2.400" fill="${INK}"/><path d="M41 52q9 9 18 0" fill="none" stroke="${INK}" stroke-width="2.400" stroke-linecap="round"/><path d="${starPath(60, 53, 5.5)}" fill="${RED}"/><path d="M92 96L70 64" stroke="${CREAM}" stroke-width="5" stroke-linecap="round"/><path d="M72 67L62 56l12 4Z" fill="${RED}"/>`],
    soda: ["#E4A83B", "#D99B2B", () => `<path d="M56 24L63 2L78-3" fill="none" stroke="${RED}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M28 32H72L65 92H35Z" fill="${CREAM}"/><path d="M35 32h8l2 60h-6ZM50.500 32h8L57 92H51ZM66 32h6L65 92H62Z" fill="${RED}"/><rect x="24" y="22" width="52" height="11" rx="4" fill="#FFF8E6"/><path d="M24 30H76" stroke="#D3B27E" stroke-width="2"/><circle cx="50" cy="60" r="12" fill="${GOLD}"/><path d="${starPath(50, 61, 8.5)}" fill="${INK}"/>`],
    plant: ["#1D4B39", "#235643", () => { const leaf = (turn, size, fill) => `<g transform="translate(50 62) rotate(${turn}) scale(${size})"><path d="M0 0C-13-12-12-33 0-46C12-33 13-12 0 0Z" fill="${fill}"/><path d="M0 0V-34" stroke="#1D4B39" stroke-width="1.800"/></g>`;
      return `${leaf(-62, 0.82, "#58A96B")}${leaf(62, 0.82, "#58A96B")}${leaf(-32, 1.02, "#79C688")}${leaf(32, 1.02, "#79C688")}${leaf(0, 1.16, "#9ADBA4")}<path d="M28 62H72V72H28Z" fill="#D22733"/><path d="M32 72H68L63 96H37Z" fill="${RED}"/>${heart(50, 85, 0.62).replace(RED, CREAM)}`; }],
    gift: [RED, "#A5121C", () => `<path d="M50 34C36 34 24 26 28 17C33 7 48 18 50 34ZM50 34C64 34 76 26 72 17C67 7 52 18 50 34Z" fill="none" stroke="${GOLD}" stroke-width="6" stroke-linejoin="round"/><rect x="20" y="50" width="60" height="42" fill="${CREAM}"/><path d="M20 50H80V56H20Z" fill="#D9C49B"/><rect x="15" y="34" width="70" height="17" rx="2" fill="#FFF8E6"/><path d="M43 34H57V92H43Z" fill="${GOLD}"/><path d="${starPath(50, 43, 7)}" fill="${RED}"/>`],
    props: ["#E4A83B", "#D99B2B", () => `<g transform="rotate(42 50 50)"><rect x="45.500" y="22" width="9" height="76" rx="3.500" fill="${RED}"/><path d="M30 6H62C70 6 74 11 76 18H62V26H30Z" fill="${INK}"/></g><g transform="rotate(-42 50 50)"><rect x="45" y="44" width="10" height="54" rx="5" fill="${CREAM}"/><rect x="39" y="30" width="22" height="16" rx="2" fill="${INK}"/><path d="M39 30V12C44 6 46 0 50-4C54 2 57 7 61 12V30Z" fill="${RED}"/></g>`],
    disco: [NIGHT, "#1B2541", () => `<path d="M50-90V16" stroke="${CREAM}" stroke-width="2"/><rect x="44" y="11" width="12" height="9" rx="2" fill="${GOLD}"/><clipPath id="disco"><circle cx="50" cy="50" r="32"/></clipPath><g clip-path="url(#disco)"><rect x="18" y="18" width="64" height="64" fill="${GOLD}"/>${range(64, i => { const row = i >> 3, col = i % 8, y0 = -32 * Math.cos(row * Math.PI / 8), y1 = -32 * Math.cos((row + 1) * Math.PI / 8), half = 32 * Math.sin((row + 0.5) * Math.PI / 8), x0 = -half * Math.cos(col * Math.PI / 8), x1 = -half * Math.cos((col + 1) * Math.PI / 8); const tint = [CREAM, GOLD, "#C98A2A", BULB, "#A96F1E", GOLD, "#FFF8E6", AMBER][(row * 3 + col * 5) % 8]; return `<rect x="${(50 + x0).toFixed(1)}" y="${(50 + y0).toFixed(1)}" width="${(x1 - x0).toFixed(1)}" height="${(y1 - y0).toFixed(1)}" fill="${tint}" stroke="${NIGHT}" stroke-width="1.100"/>`; })}</g>
      ${[[14, 24, 9], [88, 34, 7], [18, 78, 6], [84, 80, 9]].map(([x, y, r]) => `<path d="${starPath(x, y, r, r * 0.22).replace(/Z$/, "Z")}" fill="${CREAM}"/>`).join("")}`],
    icecream: ["#12405A", "#174A66", () => `<path d="M31 50H69L50 98Z" fill="${AMBER}"/><path d="M38 50L57 81M50 50L62 69M62 50L43 81M50 50L38 69" stroke="#A96F1E" stroke-width="2"/><circle cx="36" cy="40" r="16" fill="#F29BB0"/><circle cx="64" cy="40" r="16" fill="${CREAM}"/><circle cx="50" cy="26" r="17" fill="#7A4424"/><path d="M27 50q4 8 9 0q5 9 11 0q4 8 9 0q5 9 10 0q4 7 8 0Z" fill="#F7C3CD"/><circle cx="50" cy="6" r="6" fill="#D22733"/><path d="M50 2q3-9 10-9" fill="none" stroke="#D22733" stroke-width="2"/><path d="M42 20l5-3M55 17l5 3M47 29l5 2M60 30l3-4" stroke="${GOLD}" stroke-width="2.400" stroke-linecap="round"/>`],
    eagle: ["#E4A83B", "#D99B2B", () => `<g transform="translate(48 54) scale(.92) translate(-54 -54)"><path d="M18 64L84 78C83 92 92 102 112 112C136 122 150 140 160 220H-60C-54 150-30 128-4 112C10 102 14 84 18 64Z" fill="${INK}"/><path d="M20 84L12 74L20 70L11 58L22 56L15 43L27 43C30 26 44 14 60 15C70 15.500 78 20 82 28L66 46L62 62C64 72 70 78 78 82L66 81L70 90L57 84L56 94L46 85L41 95L35 84L26 92L27 81Z" fill="#FFF8E6"/><path d="M64 33C78 24 96 31 98 48C98.500 55 96 60 93 63C91 55 84 52 74 53C68 53 63 50 62 45Z" fill="${GOLD}" stroke="${INK}" stroke-width="2.600" stroke-linejoin="round"/><path d="M66 45C74 47 80 46 86 43" fill="none" stroke="${INK}" stroke-width="2.200" stroke-linecap="round"/><path d="M42 30L63 35" stroke="${INK}" stroke-width="4.500" stroke-linecap="round"/><circle cx="55" cy="38.500" r="3.800" fill="${INK}"/></g>`],
  };
  // A booth that is still a secret: the curtain is closed
  const curtain = () => `<rect x="-60" y="-60" width="220" height="220" fill="${DEEP}"/>${range(16, i => `<rect x="${-60 + i * 14}" y="-60" width="7" height="220" fill="#921019"/><rect x="${-57 + i * 14}" y="-60" width="2" height="220" fill="#B3252F"/>`)}<path d="M-60-60H160V8${range(11, i => `a10 9 0 0 1-20 0`)}Z" fill="${RED}"/><path d="M160 8${range(11, () => `a10 9 0 0 1-20 0`)}" fill="none" stroke="${GOLD}" stroke-width="3"/>`;
  function motif(name) {
    const [back, beams, draw] = name ? motifs[name] || motifs.star : [DEEP, "", curtain];
    return `<svg viewBox="0 0 100 100" style="background:${back}" aria-hidden="true" focusable="false">${beams ? rays(50, 50, 16, beams, 260) : ""}${draw()}</svg>`;
  }
  // The trucks on the Food page: four paint jobs, then they start again
  const paints = [[RED, GOLD, CREAM], ["#1E5B78", "#E9772B", CREAM], [GOLD, RED, CREAM], ["#2B6B4F", "#E4A83B", CREAM]];
  const truck = i => `<svg viewBox="0 0 320 232" aria-hidden="true" focusable="false">${truckShape(...paints[i % paints.length])}</svg>`;

  // The lid of a prize box, with a raffle ticket halfway through the slot
  const lids = [["#D3303B", CREAM, RED], ["#F8D584", RED, CREAM]];
  const slot = i => { const [top, paper, print] = lids[i % lids.length];
    return `<svg viewBox="0 0 400 132" aria-hidden="true" focusable="false"><path d="M34 66H366L400 132H0Z" fill="${top}"/><rect x="86" y="90" width="228" height="16" rx="8" fill="${INK}"/><clipPath id="slot${i}"><path d="M0-40H400V99H0Z"/></clipPath><g clip-path="url(#slot${i})"><g transform="translate(200 72) rotate(-6) scale(.92) translate(-105 -67)">${paperTicket(paper, print)}</g></g></svg>`; };

  const poster = name => `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${posters[name]()}</svg>`;

  const line = d => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true" focusable="false">${d}</svg>`;
  const icons = {
    arrow: line('<path d="M4 12h15M13 6l6 6-6 6"/>'),
    down: line('<path d="M12 4v15M6 13l6 6 6-6"/>'),
    instagram: line('<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6" fill="currentColor"/>'),
    facebook: line('<path d="M14 21v-8h3l.5-3.500H14V7.500c0-1.200.500-2 2-2h1.500V2.500H15c-3 0-4.500 1.800-4.500 4.500v2.500H7.500V13h3v8" stroke-linejoin="miter"/>'),
    youtube: line('<rect x="2.500" y="5.500" width="19" height="13" rx="4"/><path d="M10.500 9.500v5l4-2.500Z" fill="currentColor"/>'),
  };

  return { poster, frame, motif, truck, slot, icons, starPath };
})();
