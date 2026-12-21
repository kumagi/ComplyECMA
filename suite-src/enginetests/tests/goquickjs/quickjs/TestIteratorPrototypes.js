/*---
description: go-quickjs TestIteratorPrototypes
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var p = Object.getPrototypeOf([].values());
		  checkEval([typeof p.next, p === Object.getPrototypeOf([].keys()),
		   p[Symbol.toStringTag], Object.prototype.hasOwnProperty.call([].values(), "next")
		  ].join(","), "function,true,Array Iterator,false");
});

testCase(1, function () {
checkEval(Object.getPrototypeOf(new Map().keys())[Symbol.toStringTag], "Map Iterator");
});

testCase(2, function () {
checkEval(Object.getPrototypeOf(new Set().values())[Symbol.toStringTag], "Set Iterator");
});

testCase(3, function () {
checkEval(Object.getPrototypeOf(""[Symbol.iterator]())[Symbol.toStringTag], "String Iterator");
});

testCase(4, function () {
checkEval(Object.getPrototypeOf("".matchAll(/a/g))[Symbol.toStringTag], "RegExp String Iterator");
});

testCase(5, function () {
checkEval((0, eval)("try { [].values().next.call({}) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(6, function () {
checkEval((0, eval)("try { new Map().keys().next.call([]) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(7, function () {
var m = new Map(); var it = m.keys(); it.next();
		  m.set("a", 1); checkEval(String(it.next().done), "true");
});

testCase(8, function () {
var lo = "\uD834", hi = "\uDF06", pair = lo + hi;
		  var s = "a" + pair + "b";
		  var it = s[Symbol.iterator]();
		  it.next();
		  checkEval([it.next().value === pair, pair.length, pair === "𝌆"].join(","), "true,2,true");
});

testCase(9, function () {
var lo = "\uD834"; checkEval([lo.length, lo.charCodeAt(0), lo === "\uD834"].join(","), "1,55348,true");
});

testCase(10, function () {
checkEval(("\uD834" + "a").length + "," + ("a" + "\uDF06").length, "2,2");
});

;__ce.end(undefined);
