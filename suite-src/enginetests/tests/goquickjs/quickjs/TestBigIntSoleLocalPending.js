/*---
description: go-quickjs TestBigIntSoleLocalPending
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var h = 0n;
function f(n) {
  var s = (1n << 300n) + 12345n, m = (1n << 400n) + 7n, q = (1n << 450n) + 99n, t = 0n;
  for (var i = 0; i < n; i++) {
    s = s * (s = s * 3n % m, t = q * 3n % m, 5n) % m;
    q = q + t;
    h = (h * 31n + (s & 0xffffffffffffn)) % 1000000007n;
  }
  return n;
}
for (var k = 0; k < 20; k++) f(100);
checkEval(String(h), "190683611");

;__ce.end(undefined);
