/*---
description: go-quickjs TestJoinAndSplit
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = ["", "a", "bc", "def", "ghij", "klmno", "", "p"]
		  checkEval(a.join("-") + "/" + "prefix".concat(...a), "-a-bc-def-ghij-klmno--p/prefixabcdefghijklmnop");
});

testCase(1, function () {
var a = Array.from({length: 50}, (_, i) => "x" + i)
		  var s = a.join(":"), c = "".concat(...a)
		  a[0] = "changed";
		  checkEval([s.length, c.length, s.slice(-7), c.slice(0,4)].join("|"), "189|140|x48:x49|x0x1");
});

testCase(2, function () {
var a = ["a","b","c"]
		  var sep = { toString() { a.pop(); return "-" } }
		  checkEval(a.join(sep), "a-b-");
});

testCase(3, function () {
var a = ["a", "b", "c"]
		  a[1] = { toString() { a[2] = "new"; return "B" } }
		  checkEval(a.join(""), "aBnew");
});

testCase(4, function () {
var r = []
		  r.push(["\uD83D", "\uDE00"].join("") === "😀", ["\uD83D", "\uDE00"].join() === "\uD83D,\uDE00",
		    ["a\uD83D", "b"].join("\uDE00") === "a😀b", ["x", "y"].join("😀") === "x😀y",
		    [, "\uD83D", null, "\uDE00", undefined].join("").length)
		  var big = "q".repeat(100); big += "r".repeat(100)
		  r.push([big, big].join("-").length, [1, "é", true, 2.5].join("|"), [].join(), [7].join())
		  checkEval(r.join(), "true,true,true,true,2,401,1|é|true|2.5,,7");
});

testCase(5, function () {
var a = "a,b,c".split(","), b = "d,e".split(","), r = [a.join(), b.join(), a.length, b.length]
		  var many = "x,".repeat(3000).split(","); r.push(many.length, "f,g".split(",").join("+"))
		  r.push("".split(",").length, "abc".split("").join("."), "a,b,c".split(",", 2).join())
		  checkEval(r.join(" "), "a,b,c d,e 3 2 3001 f+g 1 a.b.c a,b");
});

testCase(6, function () {
checkEval([(1.005).toFixed(2), (-1.5).toFixed(0), (0.5).toFixed(0), (-0).toFixed(2), (1e21).toFixed(2),
		   (123.456).toFixed(10), (2.5).toFixed(0), (1.45).toFixed(1), (0.000001).toFixed(7)].join(), "1.00,-2,1,0.00,1e+21,123.4560000000,3,1.4,0.0000010");
});

;__ce.end(undefined);
