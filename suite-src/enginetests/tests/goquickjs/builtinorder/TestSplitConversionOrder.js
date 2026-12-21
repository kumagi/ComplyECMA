/*---
description: go-quickjs TestSplitConversionOrder
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String("undefined is not a function".split(undefined, 0).length), "0");
});

testCase(1, function () {
checkEval("a,b".split(",", 0).length + "," + "a,b".split(",", 1).join(""), "0,a");
});

testCase(2, function () {
var seen = ""
		  try { "foo".split({toString: function () { seen = "sep"; throw new RangeError() }}, 0) }
		  catch (e) { seen += "," + e.constructor.name }
		  checkEval(seen, "sep,RangeError");
});

testCase(3, function () {
var seen = []
		  "foo".split({toString: function () { seen.push("sep"); return "o" }},
		              {valueOf: function () { seen.push("lim"); return 2 }})
		  checkEval(seen.join(","), "lim,sep");
});

testCase(4, function () {
checkEval("ab".split(undefined).join("|"), "ab");
});

testCase(5, function () {
checkEval("ab".split(undefined, 1).join("|"), "ab");
});

;__ce.end(undefined);
