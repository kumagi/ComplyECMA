/*---
description: qjs str-pad-leak.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
var v1 = '';
try {
    var v2 = v1.padEnd(2147483620, 0);
} catch(_) {}


;__ce.end(undefined);
