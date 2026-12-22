/*---
description: jillclimb number_options::guest::currency_fallback
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const N = Intl.NumberFormat;
const code = new N("en", {
  style: "currency",
  currency: "zzz",
  currencyDisplay: "name",
});
const narrow = new N("en", {
  style: "currency",
  currency: "CAD",
  currencyDisplay: "narrowSymbol",
  notation: "compact",
});
const parts = narrow.formatToParts(2300000n);
checkEval(code.resolvedOptions().currency === "ZZZ" && code.format("2.5") === "2.50 ZZZ"
  && parts[0].type === "currency" && parts[0].value === "$"
  && parts.map(p => p.value).join("") === "$2.3M"
  && narrow.format(Infinity) === "$∞" && narrow.format(NaN) === "$NaN", "true");


;__ce.end(undefined);
