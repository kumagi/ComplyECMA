/*---
description: go-quickjs TestFunctionExpressionName
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var f = function g() { { let g = 1 } return typeof g }; checkEval(f(), "function");

;__ce.end(undefined);
