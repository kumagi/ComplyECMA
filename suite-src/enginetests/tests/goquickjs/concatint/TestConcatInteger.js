/*---
description: go-quickjs TestConcatInteger
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(["ab" + 12345, 12345 + "ab", "x" + -42, -42 + "x", "z" + -0, "" + 7, 1024 + ""].join(), "ab12345,12345ab,x-42,-42x,z0,7,1024");
});

testCase(1, function () {
checkEval(["" + (2 ** 53 - 1), "" + -(2 ** 53 - 1), "" + 2 ** 53, "" + 1e21, "" + 0.5, "" + NaN, "" + -Infinity].join(), "9007199254740991,-9007199254740991,9007199254740992,1e+21,0.5,NaN,-Infinity");
});

testCase(2, function () {
checkEval(["" + -0, -5 + "", "" + 1023, 1023 + "", "" + 2 ** 52, ("" + 12) === "12"].join(), "0,-5,1023,1023,4503599627370496,true");
});

testCase(3, function () {
var long = "a".repeat(62); checkEval([(long + 5).length, (long + 123).length, (5 + long).slice(0, 3)].join(), "63,65,5aa");
});

testCase(4, function () {
var s = "é"; checkEval([(s + 10).length, 10 + s, (s + 10) === "é10"].join(), "3,10é,true");
});

testCase(5, function () {
checkEval([(1 + "\uD83D") + "\uDE00" === "1😀", "\uD83D" + ("\uDE00" + 1) === "😀1",
		   ("\uD83D" + 7 + "\uDE00").length, (1 + "\uD83D" + "\uDE00").codePointAt(1)].join(), "true,true,3,128512");
});

testCase(6, function () {
var o = { valueOf() { return 3 } }; checkEval(["n" + o, o + "n", "x" + 1n, 2n + "y"].join(), "n3,3n,x1,2y");
});

;__ce.end(undefined);
