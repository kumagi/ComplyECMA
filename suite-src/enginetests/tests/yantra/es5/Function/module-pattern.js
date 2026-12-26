/*---
description: yantra es5/Function/module-pattern.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var ts;
(function (ts) {
    ts.a = 1;
})(ts || (ts = {}));
var ts;
(function (ts) {
    ts.b = 2;
})(ts || (ts = {}));
assert.strictEqual(1, ts.a);
assert.strictEqual(2, ts.b);
;__ce.end(undefined);
