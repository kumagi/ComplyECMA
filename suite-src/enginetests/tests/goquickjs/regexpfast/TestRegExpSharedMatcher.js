/*---
description: go-quickjs TestRegExpSharedMatcher
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function mk() { return /(\w)(\d)?/g }
		  var outer = mk()
		  checkEval("a1b2c".replace(outer, (m, x) => x + "a9".replace(mk(), (n, y, d) => y + d + ",") + "|"), "aa9,|ba9,|ca9,|");
});

testCase(1, function () {
function mk() { return /(a|b)*c/ }
		  var big = "ab".repeat(5000) + "c", r = []
		  r.push(mk().exec(big)[0].length, mk().exec("abc")[0], mk().exec("xbac")[1])
		  var keep = mk(); r.push(keep.exec(big)[1], keep.exec("aac")[1], mk().test("c"))
		  checkEval(r.join(), "10001,abc,a,b,a,true");
});

testCase(2, function () {
function mk() { return /x/g }
		  var a = mk(), b = mk(); a.exec("xxx"); a.exec("xxx")
		  var r = [a.lastIndex, b.lastIndex, b.exec("-x").index, a.lastIndex]
		  a.compile("y+", "g"); r.push(a.exec("xyy")[0], b.source, mk().source)
		  checkEval(r.join(), "2,0,1,2,yy,x,x");
});

;__ce.end(undefined);
