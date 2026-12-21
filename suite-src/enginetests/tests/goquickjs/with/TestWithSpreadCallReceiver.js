/*---
description: go-quickjs TestWithSpreadCallReceiver
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = { v: 7, f(a, b) { return this.v + a + b } }
	  function g() { return this === globalThis }
	  var r = []
	  with (o) { r.push(f(...[1, 2]), f(1, ...[3]), g(...[])) }
	  checkEval(r.join(), "10,11,true");
});

testCase(1, function () {
var o = { f() { "use strict"; return this === o } }
	  function h() { "use strict"; return this }
	  var r = []
	  with (o) { r.push(f(...[]), h(...[]) === undefined) }
	  checkEval(r.join(), "true,true");
});

;__ce.end(undefined);
