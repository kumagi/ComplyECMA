/*---
description: go-quickjs TestForInPrototypeChains
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function keys(o) { var s = []; for (var k in o) s.push(typeof k + ":" + k); return s.join(","); } Object.prototype.x = 1; checkEval(keys({x: 2, w: 3}), "string:x,string:w");

;__ce.end(undefined);
