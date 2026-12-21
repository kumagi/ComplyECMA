/*---
description: go-quickjs TestDirectEvalInsideWith
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var x = "global"
		  function f() { var x = "local"; return (0, eval)("x") }
		  checkEval(f(), "global");

;__ce.end(undefined);
