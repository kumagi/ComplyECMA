/*---
description: go-quickjs TestArrayToLocaleString
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = {0: 1, length: 1}; checkEval(Array.prototype.toLocaleString.call(o), "1");

;__ce.end(undefined);
