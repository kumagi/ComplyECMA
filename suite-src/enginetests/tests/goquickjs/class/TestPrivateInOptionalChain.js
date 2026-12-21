/*---
description: go-quickjs TestPrivateInOptionalChain
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class C { #f = "T"; m(o) { return o?.c.#f } }
		  var c = new C(); checkEval(c.m({c: c}) + "," + c.m(null), "T,undefined");
});

testCase(1, function () {
class C { #f = "T"; m(o) { return o?.#f } }
		  var c = new C(); checkEval(c.m(c) + "," + c.m(null), "T,undefined");
});

testCase(2, function () {
class C { #f = 1; m(o) { return o?.c?.#f } }
		  var c = new C(); checkEval(c.m({c: c}) + "," + c.m({}), "1,undefined");
});

testCase(3, function () {
class C { v = 7; #m() { return this.v }; go(o) { return o?.#m() } }
		  var c = new C(); checkEval(c.go(c) + "," + c.go(null), "7,undefined");
});

testCase(4, function () {
class C { #m(a, b) { return a + b }; go(o) { return o?.#m(1, 2) } }
		  checkEval(String(new C().go(new C())), "3");
});

;__ce.end(undefined);
