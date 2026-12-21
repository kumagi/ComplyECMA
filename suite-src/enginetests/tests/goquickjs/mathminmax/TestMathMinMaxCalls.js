/*---
description: go-quickjs TestMathMinMaxCalls
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f(a, b) { return [Math.max(a, b), Math.min(a, b)] } var r = []
		  for (var p of [[1, 2], [2, 1], [-1, -2], [NaN, 1], [1, NaN], [Infinity, -Infinity], [0.5, 0.25]]) r.push(f(p[0], p[1]).join("/"))
		  r.push(Object.is(Math.max(-0, 0), 0), Object.is(Math.max(0, -0), 0), Object.is(Math.min(0, -0), -0), Object.is(Math.min(-0, 0), -0))
		  checkEval(r.join(), "2/1,2/1,-1/-2,NaN/NaN,NaN/NaN,Infinity/-Infinity,0.5/0.25,true,true,true,true");
});

testCase(1, function () {
var log = [], o = { valueOf() { log.push("o"); return 3 } }, p = { valueOf() { log.push("p"); return 1 } }
		  var r = [Math.max(), Math.min(), Math.max(4), Math.max(1, 5, 3), Math.min(o, p), Math.max("7", 2), Math.min(1, undefined)]
		  checkEval(r.join() + " " + log.join(""), "-Infinity,Infinity,4,5,1,7,NaN op");
});

testCase(2, function () {
var max = Math.max, s = 0; for (var i = 0; i < 5; i++) s += Math.max(i, 2) + Math.min(i, 2)
		  Math.max = function (a, b) { return "mine" }; var after = Math.max(1, 2); Math.max = max; checkEval(s + " " + after, "20 mine");
});

testCase(3, function () {
var r = [];
		  [3, 1].sort(function (a, b) { r.push(Math.max(a, b)); return a - b }); checkEval(r.join(), "3");
});

;__ce.end(undefined);
