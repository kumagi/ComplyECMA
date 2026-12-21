/*---
description: go-quickjs TestArrayToLocaleString
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var n = 0; Number.prototype.toLocaleString = function () { n++; return "N" };
		  checkEval(new Uint8Array([1, 2]).toLocaleString() + "," + n, "N,N,2");

;__ce.end(undefined);
