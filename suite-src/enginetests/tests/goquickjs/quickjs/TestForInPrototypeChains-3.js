/*---
description: go-quickjs TestForInPrototypeChains
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function keys(o) { var s = []; for (var k in o) s.push(typeof k + ":" + k); return s.join(","); } Object.prototype.z = 1; Array.prototype.y = 2; checkEval(keys([7]), "string:0,string:y,string:z");

;__ce.end(undefined);
