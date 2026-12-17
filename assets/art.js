/* The drawings on the posters, stars and icons. You never need to edit this file. */
const Art = (() => {
  const INK = "#0B0806", RED = "#B3151F", DEEP = "#7A0C14", GOLD = "#F0BC4E", AMBER = "#DFA136", CREAM = "#F8E7C4", BULB = "#FFE7A8";
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const at = (cx, cy, r, deg) => { const a = deg * Math.PI / 180; return [(cx + r * Math.cos(a)).toFixed(1), (cy + r * Math.sin(a)).toFixed(1)]; };

  const starPath = (cx, cy, R, r = R * 0.42) =>
    "M" + Array.from({ length: 10 }, (_, i) => at(cx, cy, i % 2 ? r : R, -90 + i * 36).join(" ")).join("L") + "Z";
  const rays = (cx, cy, n, fill, r = 460) =>
    range(n, i => `<path d="M${cx} ${cy}L${at(cx, cy, r, i * 360 / n)}L${at(cx, cy, r, (i + 0.5) * 360 / n)}Z" fill="${fill}"/>`);
  const ticketShape = "M6 0H204a6 6 0 0 1 6 6V42a13 13 0 0 0 0 26V104a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6V68a13 13 0 0 0 0-26V6a6 6 0 0 1 6-6Z";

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
    spots() {
      return `<rect width="300" height="400" fill="#120C0A"/><path d="M52 372L168-20H292Z" fill="#FFE9B5" opacity=".24"/><path d="M248 372L132-20H8Z" fill="#FFE9B5" opacity=".24"/>
        <path d="M52 372L204-20H262Z" fill="#FFF4D6" opacity=".3"/><path d="M248 372L96-20H38Z" fill="#FFF4D6" opacity=".3"/>
        <path d="${starPath(150, 152, 84)}" fill="${GOLD}"/><path d="M150 152L150 68L170.7 123.4ZM150 152L229.9 126L183.6 162.9ZM150 152L199.4 220L150 187.3ZM150 152L100.6 220L116.4 162.9ZM150 152L70.1 126L129.3 123.4Z" fill="${AMBER}"/>
        ${[52, 248].map(x => `<path d="M${x - 26} 372h52l-9 28h-34Z" fill="${RED}"/><ellipse cx="${x}" cy="372" rx="26" ry="8" fill="${BULB}"/>`).join("")}`;
    },
    reel() {
      return `<rect width="300" height="400" fill="#8E1019"/>${rays(150, 178, 18, "#9C1520")}
        <path d="M150 238H300V300H150Z" fill="${INK}"/>${range(8, i => `<rect x="${168 + i * 18}" y="244" width="10" height="8" rx="2" fill="#8E1019"/><rect x="${168 + i * 18}" y="286" width="10" height="8" rx="2" fill="#8E1019"/>`)}
        <circle cx="150" cy="178" r="122" fill="${INK}"/><circle cx="150" cy="178" r="112" fill="${GOLD}"/><circle cx="150" cy="178" r="112" fill="none" stroke="${AMBER}" stroke-width="9"/>
        ${range(5, i => { const [x, y] = at(150, 178, 66, -90 + i * 72); return `<circle cx="${x}" cy="${y}" r="27" fill="${INK}"/><circle cx="${x}" cy="${y}" r="27" fill="none" stroke="${AMBER}" stroke-width="3"/>`; })}
        ${range(5, i => { const [x, y] = at(150, 178, 92, -54 + i * 72); return `<circle cx="${x}" cy="${y}" r="5" fill="${INK}"/>`; })}<circle cx="150" cy="178" r="15" fill="${INK}"/><circle cx="150" cy="178" r="5" fill="${CREAM}"/>`;
    },
    wheel() {
      const colors = [RED, CREAM, GOLD];
      return `<rect width="300" height="400" fill="#11182B"/><path d="M0 250Q150 190 300 250V400H0Z" fill="#1B1E33"/>${range(16, i => `<circle cx="${(i * 83 + 17) % 300}" cy="${(i * 47 + 12) % 130}" r="${1 + (i % 3) * 0.5}" fill="${CREAM}" opacity=".8"/>`)}
        <path d="M150 176L88 352M150 176L212 352" stroke="${CREAM}" stroke-width="9"/><path d="M112 284H188" stroke="${CREAM}" stroke-width="5"/>
        ${range(12, i => `<path d="M150 176L${at(150, 176, 112, i * 30 + 15)}" stroke="${AMBER}" stroke-width="3"/>`)}
        <circle cx="150" cy="176" r="112" fill="none" stroke="${GOLD}" stroke-width="8"/><circle cx="150" cy="176" r="62" fill="none" stroke="${AMBER}" stroke-width="3"/>
        ${range(12, i => { const [x, y] = at(150, 176, 112, i * 30 + 15).map(Number); return `<path d="M${x - 13} ${y + 3}h26l-3 15a6 6 0 0 1-6 5h-8a6 6 0 0 1-6-5Z" fill="${colors[i % 3]}"/><circle cx="${x}" cy="${y}" r="4.5" fill="${BULB}"/>`; })}
        <circle cx="150" cy="176" r="15" fill="${RED}" stroke="${GOLD}" stroke-width="5"/><path d="M0 352H300V400H0Z" fill="${INK}"/>${range(11, i => `<circle cx="${i * 30}" cy="352" r="4" fill="${BULB}"/>`)}`;
    },
    ticket() {
      const ticket = (fill, line) => `<path d="${ticketShape}" fill="${fill}"/><rect x="18" y="12" width="132" height="86" fill="none" stroke="${line}" stroke-width="3"/><path d="M163 8V102" stroke="${line}" stroke-width="3" stroke-dasharray="6 6"/><path d="${starPath(84, 57, 31)}" fill="${line}"/><path d="${starPath(186, 56, 12)}" fill="${line}"/>`;
      return `<rect width="300" height="400" fill="#E4A83B"/>${rays(150, 196, 18, "#D99B2B")}
        <g transform="translate(62 222) rotate(17)">${ticket(INK, GOLD)}</g><g transform="translate(34 134) rotate(-13)">${ticket(RED, CREAM)}</g>`;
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
    megaphone() {
      return `<rect width="300" height="400" fill="#E4A83B"/>${rays(86, 236, 18, "#D99B2B")}
        <g transform="translate(-20 18) rotate(-14 150 210) scale(.96)"><path d="M108 246l14 62a11 11 0 0 0 11 8h12a9 9 0 0 0 9-11l-15-62Z" fill="${INK}"/><path d="M56 190h22v56H56a10 10 0 0 1-10-10v-36a10 10 0 0 1 10-10Z" fill="${INK}"/><path d="M76 188L214 116V320L76 248Z" fill="${RED}"/><path d="M108 171L134 157.600V278.400L108 265Z" fill="${CREAM}"/><ellipse cx="214" cy="218" rx="25" ry="102" fill="${DEEP}"/><ellipse cx="214" cy="218" rx="25" ry="102" fill="none" stroke="${CREAM}" stroke-width="6"/><ellipse cx="216" cy="218" rx="9" ry="34" fill="${INK}"/></g>
        <path d="M234 124q17 32 19 68M257 102q21 44 22 92" fill="none" stroke="${RED}" stroke-width="9" stroke-linecap="round"/>`;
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
    ticket: ["24 80 256 232", "#E4A83B"], tent: ["28 60 244 236", "#1C0E0C"], megaphone: ["20 98 276 236", "#E4A83B"], phone: ["42 92 216 196", RED],
  };
  function frame(name, colors) {
    const [view, color] = shots[name], list = colors && colors.length ? colors : [GOLD, RED];
    const back = color || `linear-gradient(90deg,${list.map((c, i) => `${c} 0 ${100 * (i + 1) / list.length}%`).join()})`;
    return `<i class="shot" style="background:${back}" aria-hidden="true"><svg viewBox="${view}" focusable="false">${posters[name]()}</svg></i>`;
  }

  const order = ["tent", "spots", "wheel", "reel", "ticket", "camera", "megaphone", "clapper"];
  function poster(which) {
    const name = typeof which === "number" ? order[which % order.length] : which;
    return `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${posters[name]()}</svg>`;
  }

  // Walk of Fame tile: speckled stone with a brass-edged star. Same speckles every time.
  function walkOfFame() {
    let seed = 20270220;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const chips = (n, colors, size) => range(n, i => {
      const x = rnd() * 400, y = rnd() * 400, s = size * (0.35 + rnd());
      return `<path d="M${Array.from({ length: 4 }, (_, k) => at(x, y, s * (0.6 + rnd() * 0.7), k * 90 + rnd() * 50).join(" ")).join("L")}Z" fill="${colors[i % colors.length]}"/>`;
    });
    const star = starPath(200, 214, 186, 80);
    return `<svg viewBox="0 0 400 400" aria-hidden="true" focusable="false"><defs><clipPath id="wof"><path d="${star}"/></clipPath></defs>
      <rect width="400" height="400" fill="#2B2827"/>${chips(330, ["#3C3837", "#4C4745", "#1D1B1A", "#6B6460", "#8B8178"], 5)}
      <g clip-path="url(#wof)"><rect width="400" height="400" fill="#B4544B"/>${chips(330, ["#C76A5F", "#9D423B", "#D98C7F", "#8A342F", "#E7B5A6"], 5)}</g>
      <path d="${star}" fill="none" stroke="#5E4216" stroke-width="11"/><path d="${star}" fill="none" stroke="#E2B04A" stroke-width="7"/></svg>`;
  }

  const line = d => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true" focusable="false">${d}</svg>`;
  const icons = {
    arrow: line('<path d="M4 12h15M13 6l6 6-6 6"/>'),
    down: line('<path d="M12 4v15M6 13l6 6 6-6"/>'),
    instagram: line('<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6" fill="currentColor"/>'),
    facebook: line('<path d="M14 21v-8h3l.5-3.500H14V7.500c0-1.200.500-2 2-2h1.500V2.500H15c-3 0-4.500 1.800-4.500 4.500v2.500H7.500V13h3v8" stroke-linejoin="miter"/>'),
    youtube: line('<rect x="2.500" y="5.500" width="19" height="13" rx="4"/><path d="M10.500 9.500v5l4-2.500Z" fill="currentColor"/>'),
  };

  return { poster, frame, walkOfFame, icons, starPath };
})();
