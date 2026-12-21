/*---
description: go-quickjs TestPrivateClassMembers
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class A { #p = 5; get() { return this.#p; } } checkEval(new A().get(), "5");
});

testCase(1, function () {
class A { #m() { return 4; } call() { return this.#m(); } } checkEval(new A().call(), "4");
});

testCase(2, function () {
class Counter { #n = 0; inc() { this.#n++; return this.#n; } }
		  const c = new Counter(); c.inc(); checkEval(c.inc(), "2");
});

testCase(3, function () {
class A { #p = 5; } checkEval(Object.keys(new A()).length, "0");
});

testCase(4, function () {
class A { #p = 5; } checkEval(JSON.stringify(new A()), "{}");
});

testCase(5, function () {
class A { #p = 5; } checkEval(Object.getOwnPropertyNames(new A()).length, "0");
});

;__ce.end(undefined);
