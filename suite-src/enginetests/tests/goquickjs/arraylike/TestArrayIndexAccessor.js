/*---
description: go-quickjs TestArrayIndexAccessor
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = [0, 1]; Object.defineProperty(a, 0, {get() { return 5; }});
		  checkEval(String(a[0]), "5");
});

testCase(1, function () {
var log = []; var a = [0, 1];
		  Object.defineProperty(a, 0, {get() { log.push("g"); return 5; }});
		  checkEval(a.map(x => x).join(",") + "|" + log.length, "5,1|1");
});

testCase(2, function () {
var a = [0]; Object.defineProperty(a, 0, {value: 7, writable: false});
		  a[0] = 9; checkEval(String(a[0]), "7");
});

;__ce.end(undefined);
