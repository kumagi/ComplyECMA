/*---
description: go-quickjs TestDirectEval
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var x = "global"; var e = eval; function f() { var x = "local"; return e("x") } checkEval(f(), "global");

;__ce.end(undefined);
