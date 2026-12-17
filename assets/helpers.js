/* Small tools used by site.js. You never need to edit this file. */
const Helpers = (() => {
  const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const TAIWAN_OFFSET = 8 * 3600 * 1000; // Taiwan is UTC+8 all year
  const INK = "#0B0806";
  const WHITE = "#FFFFFF";

  function isBlank(value) {
    if (value === undefined || value === null) return true;
    if (typeof value === "string") return value.trim() === "";
    if (Array.isArray(value)) return value.every(isBlank);
    if (typeof value === "object") return Object.values(value).every(isBlank);
    return false;
  }

  const filled = list => (Array.isArray(list) ? list.filter(item => !isBlank(item)) : []);

  const escapeHtml = text =>
    isBlank(text) ? "" : String(text).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const curly = text =>
    isBlank(text) ? "" : String(text)
      .replace(/(^|[\s([{—–])'(?=\S)/g, "$1‘").replace(/'/g, "’")
      .replace(/(^|[\s([{—–‘])"(?=\S)/g, "$1“").replace(/"/g, "”")
      .replace(/(\d) (?=[ap]\.?m\b)/gi, "$1\u00a0") // never splits "4:00 p.m." over two lines...
      .replace(/(\d:\d\d)–(?=\d)/g, "$1\u2060–\u2060"); // ...or "9:30–10:30"

  // Also keeps a full date ("February 20, 2027") and the hours ("10:00 a.m. – 1:00 p.m.") each on one line
  const whole = text => curly(text)
    .replace(/([A-Z][a-z]+) (\d{1,2}), (\d{4})/g, "$1\u00a0$2,\u00a0$3")
    .replace(/(\d:\d\d(?:\u00a0[ap]\.?m\.?)?) – (?=\d)/gi, "$1\u00a0–\u00a0");

  // "2027-02-20 10:30" (Taiwan time) -> a moment in time, or null when it can't be read
  function parseTaiwanTime(text) {
    const m = /^\s*(\d{4})-(\d{1,2})-(\d{1,2})(?:[T\s]+(\d{1,2}):(\d{2}))?\s*$/.exec(text || "");
    if (!m) return null;
    const [year, month, day, hour, minute] = m.slice(1).map(n => Number(n || 0));
    const wall = new Date(Date.UTC(year, month - 1, day, hour, minute));
    const real = wall.getUTCMonth() === month - 1 && wall.getUTCDate() === day && hour < 24 && minute < 60;
    return real ? wall.getTime() - TAIWAN_OFFSET : null;
  }

  const taiwanDate = now => new Date(now + TAIWAN_OFFSET).toISOString().slice(0, 10);

  function countdown(target, now) {
    if (now >= target) return { phase: taiwanDate(now) === taiwanDate(target) ? "today" : "after" };
    const left = Math.ceil((target - now) / 1000);
    return {
      phase: "before",
      days: Math.floor(left / 86400),
      hours: Math.floor((left % 86400) / 3600),
      minutes: Math.floor((left % 3600) / 60),
      seconds: left % 60,
    };
  }

  function dayLabel(iso) {
    const moment = parseTaiwanTime(iso);
    if (moment === null) return null;
    const d = new Date(moment + TAIWAN_OFFSET);
    const name = DAY_NAMES[d.getUTCDay()], month = MONTH_NAMES[d.getUTCMonth()], number = d.getUTCDate();
    return { weekday: name.slice(0, 3).toUpperCase(), date: `${month.slice(0, 3)} ${number}`, number: String(number), long: `${name}, ${month} ${number}` };
  }

  // Dark or light lettering, whichever is easier to read on the given colour
  function textOn(color) {
    const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(color).trim());
    if (!hex) return INK;
    const full = hex[1].length === 3 ? [...hex[1]].map(c => c + c).join("") : hex[1];
    const light = value => { const c = value / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
    const [r, g, b] = [0, 2, 4].map(i => light(parseInt(full.slice(i, i + 2), 16)));
    const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const onInk = (luminance + 0.05) / 0.0526, onWhite = 1.05 / (luminance + 0.05);
    return onInk >= onWhite ? INK : WHITE;
  }

  function telLink(number) {
    const digits = String(number).replace(/\D/g, "");
    if (String(number).trim().startsWith("+")) return "tel:+" + digits;
    return digits.startsWith("0") ? "tel:+886" + digits.slice(1) : "tel:" + digits;
  }

  function handle(url) {
    const m = /^https?:\/\/[^/]+\/@?([^/?#]+)/i.exec(url || "");
    return m ? "@" + m[1] : "";
  }

  function safeUrl(url) {
    const text = String(url || "").trim();
    return /^(https?:|mailto:|tel:)/i.test(text) || !/^[^/?#]*:/.test(text) ? text : "";
  }

  // Plain-words help when someone makes a typo in content.js
  function typoHint(message) {
    if (/Unexpected (string|identifier|number|token '[{["'])|after property list/i.test(message)) return "A comma is probably missing at the end of the line above.";
    if (/Invalid or unexpected token|unterminated|unescaped|Invalid character|Unexpected EOF/i.test(message)) return "A quote mark is probably missing on this line.";
    return "Check the last line you changed for a missing quote mark, comma or bracket.";
  }

  return { isBlank, filled, escapeHtml, curly, whole, parseTaiwanTime, taiwanDate, countdown, dayLabel, textOn, telLink, handle, safeUrl, typoHint };
})();

if (typeof module !== "undefined") module.exports = Helpers;
