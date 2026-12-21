/*---
description: go-quickjs TestDirectEvalInsideWith
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var out = ""
		  function f() { var y = 3; with ({}) { out = eval(..."y") } }
		  f()
		  checkEval(String(out), "3");

;__ce.end(undefined);
