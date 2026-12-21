/*---
description: go-quickjs TestForHeadPerIterationBindings
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var probeBefore, probeTest, probeIncr, probeBody, run = true
		  for (
		    let x = "outside", _ = probeBefore = function () { return x };
		    run && (x = "inside", probeTest = function () { return x });
		    probeIncr = function () { return x }
		  ) probeBody = function () { return x }, run = false;
		  checkEval([probeBefore(), probeTest(), probeBody(), probeIncr()].join(","), "outside,inside,inside,inside");
});

testCase(1, function () {
var fs = []
		  for (let i = 0; i < 3; i++) fs.push(function () { return i })
		  checkEval(fs.map(function (f) { return f() }).join(","), "0,1,2");
});

testCase(2, function () {
var fs = []
		  for (var i = 0; i < 3; i++) fs.push(function () { return i })
		  checkEval(fs.map(function (f) { return f() }).join(","), "3,3,3");
});

testCase(3, function () {
var fs = []
		  for (let i = 0; i < 3; i++) { fs.push(function () { return i }); continue }
		  checkEval(fs.map(function (f) { return f() }).join(","), "0,1,2");
});

;__ce.end(undefined);
