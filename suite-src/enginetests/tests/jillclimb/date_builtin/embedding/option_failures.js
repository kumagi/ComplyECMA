/*---
description: jillclimb date_builtin::embedding::option_failures
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var d = new Date(0);
var bad = {
  get length() {
    throw d;
  },
  get hour() {
    throw d;
  },
};
var a = new Date(NaN).toLocaleString(bad, bad);
var b, c, e;
try {
  d.toLocaleDateString(["en", "bad_tag"], bad);
} catch (err) {
  b = err;
}
try {
  d.toLocaleDateString("en", bad);
} catch (err) {
  c = err;
}
try {
  d.toLocaleDateString("en", { hour: { toString() {} } });
} catch (err) {
  e = err;
}
checkEval(a === "Invalid Date" && b instanceof RangeError && c === d
  && e instanceof RangeError, "true");


;__ce.end(undefined);
