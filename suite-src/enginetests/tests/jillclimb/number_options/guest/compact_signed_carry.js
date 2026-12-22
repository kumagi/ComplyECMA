/*---
description: jillclimb number_options::guest::compact_signed_carry
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const f = new Intl.NumberFormat("es", {
  notation: "compact",
  compactDisplay: "long",
  roundingMode: "floor",
  maximumFractionDigits: 0,
});
function pair(a, b, expected) {
  const parts = f.formatRangeToParts(a, b);
  return f.format(a) === expected && f.format(b) === expected
    && parts[0].type === "approximatelySign"
    && parts.every(p => p.source === "shared")
    && f.formatRange(a, b) === parts[0].value + expected;
}
checkEval(pair(-9600000, -10000000, "-10 millones")
  && pair(-9600000n, -10000000, "-10 millones")
  && pair(-9600000000000, -10000000000000n, "-10 billones")
  && pair(-9600000000000n, -10000000000000n, "-10 billones"), "true");


;__ce.end(undefined);
