/*---
description: jillclimb intl_legacy::reentry
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var C = Intl.NumberFormat, n = 0;
var x = Object.create(C.prototype);
C.call(x, "en", { maximumFractionDigits: 0 });
var w = new Proxy(x, {
  getPrototypeOf(t) {
    n++;
    if (n < 120) C.prototype.resolvedOptions.call(w);
    return C.prototype;
  },
});
try {
  C.prototype.resolvedOptions.call(w);
} catch (e) {
  n = -1;
}
checkEval(n === 120, "true");


;__ce.end(undefined);
