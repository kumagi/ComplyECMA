/*---
description: go-quickjs TestCallbackArgumentsAreNotShared
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var kept = []
		  ;[10, 20, 30].forEach(function () { kept.push(arguments) })
		  checkEval(kept.map(function (a) { return a[0] + ":" + a[1] }).join(), "10:0,20:1,30:2");
});

testCase(1, function () {
var kept = []
		  ;[10, 20].map(function () { kept.push(arguments); return 0 })
		  checkEval(kept.map(function (a) { return a.length + "/" + a[0] }).join(), "3/10,3/20");
});

testCase(2, function () {
var kept = []
		  ;[1, 2, 3].filter(function () { kept.push(arguments); return true })
		  checkEval(kept.map(function (a) { return a[1] }).join(), "0,1,2");
});

testCase(3, function () {
var kept = []
		  ;[1, 2, 3].reduce(function (acc) { kept.push(arguments); return acc }, 0)
		  checkEval(kept.map(function (a) { return a[0] + "+" + a[1] }).join(), "0+1,0+2,0+3");
});

testCase(4, function () {
var kept = []
		  ;[3, 1, 2].sort(function (a, b) { kept.push(arguments); return a - b })
		  checkEval(kept.every(function (a) { return a.length === 2 }) + ":" + (kept.length > 0), "true:true");
});

testCase(5, function () {
var kept = []
		  new Map([["a", 1], ["b", 2]]).forEach(function () { kept.push(arguments) })
		  checkEval(kept.map(function (a) { return a[1] + "=" + a[0] }).join(), "a=1,b=2");
});

testCase(6, function () {
var kept = []
		  new Set([1, 2]).forEach(function () { kept.push(arguments) })
		  checkEval(kept.map(function (a) { return a[0] }).join(), "1,2");
});

testCase(7, function () {
var kept = []
		  Array.from([1, 2], function () { kept.push(arguments); return 0 })
		  checkEval(kept.map(function (a) { return a[0] + "@" + a[1] }).join(), "1@0,2@1");
});

testCase(8, function () {
var kept = []
		  ;[[1], [2]].flatMap(function (x) { kept.push(arguments); return x })
		  checkEval(kept.map(function (a) { return a[1] }).join(), "0,1");
});

testCase(9, function () {
var kept = []
		  Object.groupBy([1, 2], function (v) { kept.push(arguments); return "k" })
		  checkEval(kept.map(function (a) { return a[0] }).join(), "1,2");
});

testCase(10, function () {
var kept = []
		  ;[1, 2, 3].forEach(function (...a) { kept.push(a) })
		  checkEval(kept.map(function (a) { return a.join("/") }).join("|"), "1/0/1,2,3|2/1/1,2,3|3/2/1,2,3");
});

testCase(11, function () {
var gs = []
		  var made = [7, 8].map(function* () { gs.push(arguments); yield arguments[0] })
		  made.forEach(function (g) { g.next() })
		  checkEval(gs.map(function (a) { return a[0] }).join(), "7,8");
});

testCase(12, function () {
var out = [7, 8].map(function* (x) { yield arguments[0] })
		  checkEval(out.map(function (g) { return g.next().value }).join(), "7,8");
});

testCase(13, function () {
var kept = []
		  Array.from([1, 2].values().map(function (v) { kept.push(arguments); return v }))
		  checkEval(kept.map(function (a) { return a[0] + "@" + a[1] }).join(), "1@0,2@1");
});

testCase(14, function () {
var kept = []
		  ;[1, 2].values().forEach(function () { kept.push(arguments) })
		  checkEval(kept.map(function (a) { return a[1] }).join(), "0,1");
});

testCase(15, function () {
var kept = []
		  ;[1, 2].values().reduce(function (acc) { kept.push(arguments); return acc }, 0)
		  checkEval(kept.map(function (a) { return a[1] }).join(), "1,2");
});

testCase(16, function () {
var kept = []
		  Array.from([1, 2].values().filter(function () { kept.push(arguments); return true }))
		  checkEval(kept.map(function (a) { return a[1] }).join(), "0,1");
});

testCase(17, function () {
var out = []
		  ;[1, 2].forEach(function (x) {
		    [10, 20].forEach(function (y) { out.push(x + "-" + y) })
		  })
		  checkEval(out.join(), "1-10,1-20,2-10,2-20");
});

testCase(18, function () {
checkEval([[3, 1], [2, 4]].map(function (a) { return a.sort(function (x, y) {
		    return [x, y].sort(function (p, q) { return p - q })[0] - y
		  }).join("") }).join(), "13,24");
});

;__ce.end(undefined);
