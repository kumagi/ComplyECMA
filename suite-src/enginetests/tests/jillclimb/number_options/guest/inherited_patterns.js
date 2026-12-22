/*---
description: jillclimb number_options::guest::inherited_patterns
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function check(tag, parent, amount, pair, days) {
  const n = new Intl.NumberFormat(tag, { notation: "compact" });
  const l = new Intl.ListFormat(tag);
  const t = new Intl.RelativeTimeFormat(tag);
  const d = new Intl.DurationFormat(tag);
  const value = { days: 3, hours: 2 };
  return [n, l, t, d].every(f => f.resolvedOptions().locale === tag)
    && n.format(1e12) === amount && l.format(["a", "b"]) === pair
    && t.format(2, "days") === days
    && d.format(value) === new Intl.DurationFormat(parent).format(value);
}
checkEval(check("en-US", "en", "1T", "a and b", "in 2 days")
  && check("zh-TW", "zh-Hant", "1兆", "a和b", "2 天後"), "true");


;__ce.end(undefined);
