/*---
description: go-quickjs TestPerMatchCallbackArguments
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var kept = []
		  "a-b-c".replaceAll("-", function () { kept.push(arguments); return "+" })
		  checkEval(kept.map(function (a) { return a[0] + "@" + a[1] }).join(), "-@1,-@3");
});

testCase(1, function () {
checkEval("abc".replace("b", function (m, i, s) { return m + i + s }), "ab1abcc");
});

testCase(2, function () {
var kept = []
		  "a1b2".replace(/([a-z])(\d)/g, function () { kept.push(arguments); return "" })
		  checkEval(kept.map(function (a) { return a[0] + ":" + a[1] + a[2] + "@" + a[3] }).join(), "a1:a1@0,b2:b2@2");
});

testCase(3, function () {
checkEval("a1b2".replace(/(?<l>[a-z])(?<d>\d)/g, function () {
		    var g = arguments[arguments.length - 1]
		    return g.l + g.d + "|"
		  }), "a1|b2|");
});

testCase(4, function () {
var kept = []
		  "xyz".replace(/./g, function () { kept.push(Array.prototype.slice.call(arguments)) })
		  checkEval(kept.map(function (a) { return a[0] + a[1] }).join(), "x0,y1,z2");
});

testCase(5, function () {
var kept = []
		  Array.from({length: 2, 0: "a", 1: "b"}, function () { kept.push(arguments); return 0 })
		  checkEval(kept.map(function (a) { return a[0] + "@" + a[1] }).join(), "a@0,b@1");
});

testCase(6, function () {
var kept = []
		  Array.from(new Set(["a", "b"]), function () { kept.push(arguments); return 0 })
		  checkEval(kept.map(function (a) { return a[0] + "@" + a[1] }).join(), "a@0,b@1");
});

;__ce.end(undefined);
