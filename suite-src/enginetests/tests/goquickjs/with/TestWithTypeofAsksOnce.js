/*---
description: go-quickjs TestWithTypeofAsksOnce
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = []
	  var p = new Proxy({}, { has(t, k) { log.push(String(k)); return false } })
	  function f() { var x = 1; with (p) { return typeof x } }
	  checkEval(f() + ":" + log.join(), "number:x");

;__ce.end(undefined);
