/*---
description: qjs bug488-upstream.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
// for-of with yield in iterable expression should not cause stack underflow
function* x() {
    for (var e of yield []);
}
var g = x();
g.next();
g.return("test");

;__ce.end(undefined);
