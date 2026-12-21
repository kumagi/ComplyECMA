/*---
description: go-quickjs TestDirectEvalVarBelongsToTheCaller
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() { "use strict"; eval("var q = 7"); return typeof q }
		  checkEval(f(), "undefined");

;__ce.end(undefined);
