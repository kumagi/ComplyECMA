/*---
description: go-quickjs TestDestructuringResolvesTargetsFirst
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = {x: 1}
		  var x = "outer"
		  with (o) { var {p: x} = {p: 5} }
		  checkEval([o.x, globalThis.x].join(","), "5,outer");

;__ce.end(undefined);
