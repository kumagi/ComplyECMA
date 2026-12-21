/*---
description: go-quickjs TestFunctionExpressionName
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(n) { return n ? f(n - 1) : "orig" }
		  var g = f
		  f = function () { return "new" }
		  checkEval(g(1), "new");

;__ce.end(undefined);
