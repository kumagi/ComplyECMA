/*---
description: go-quickjs TestDestructuringResolvesTargetsFirst
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(2, function () {
var log = []
		  var env = new Proxy({}, {has: function (t, k) { log.push(String(k)); return false }})
		  with (env) { var [a1, b1] = [1, 2] }
		  checkEval([log.join(","), a1, b1].join("|"), "a1,b1|1|2");
});

testCase(3, function () {
var {a: x1, b: y1} = {a: 1, b: 2}; checkEval([x1, y1].join(","), "1,2");
});

testCase(4, function () {
var [p, q = 7] = [1]; checkEval([p, q].join(","), "1,7");
});

testCase(5, function () {
var {m: {n} = {n: 3}} = {}; checkEval(String(n), "3");
});

testCase(6, function () {
var o = {}
		  ;({x: o.p = 5} = {});
		  checkEval(String(o.p), "5");
});

;__ce.end(undefined);
