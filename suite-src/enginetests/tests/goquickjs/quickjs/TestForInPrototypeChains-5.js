/*---
description: go-quickjs TestForInPrototypeChains
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function keys(o) { var s = []; for (var k in o) s.push(typeof k + ":" + k); return s.join(","); } var top = {k: 1, j: 2}; var mid = Object.create(top);
		  Object.defineProperty(mid, "k", {value: 3, enumerable: false});
		  checkEval(keys(Object.create(mid)), "string:j");

;__ce.end(undefined);
