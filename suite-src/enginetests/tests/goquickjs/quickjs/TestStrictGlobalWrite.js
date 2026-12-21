/*---
description: go-quickjs TestStrictGlobalWrite
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
"use strict"; function setLater(v) { later = v; return later } function setFixed(v) { fixed = v }
;
let later = 0; const fixed = 1;
;
var r = [setLater(5), later, Object.hasOwn(globalThis, "later")];
		try { setFixed(2) } catch (e) { r.push(e.constructor.name) } checkEval(r.join(), "5,5,false,TypeError");

;__ce.end(undefined);
