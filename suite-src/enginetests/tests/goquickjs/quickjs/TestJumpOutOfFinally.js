/*---
description: go-quickjs TestJumpOutOfFinally
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var cars = {a: 1, b: 2, c: 3}, c = 0, fin = 0
		  for (var x in cars) {
		    try { throw "ex" } catch (e) { c += 1 } finally { fin = 1; continue }
		    fin = 0
		  }
		  checkEval(c + "," + fin, "3,1");
});

testCase(1, function () {
var c = 0, fin = 0
		  for (var i = 0; i < 3; i++) {
		    try { c += 1; throw "ex" } finally { fin = 1; continue }
		    fin = -1
		  }
		  checkEval(c + "," + fin, "3,1");
});

testCase(2, function () {
var c = 0
		  for (var x of [1, 2, 3]) { try { c += 1 } finally { break } }
		  checkEval(String(c), "1");
});

testCase(3, function () {
var c = 0
		  for (var x of [1, 2, 3]) { try { c += 1; throw "e" } catch (e) {} finally { continue } }
		  checkEval(String(c), "3");
});

testCase(4, function () {
function f() { try { return 1 } finally { } }
		  checkEval(String(f()), "1");
});

testCase(5, function () {
var fin = 0
		  try { (function () { try { throw "e" } finally { fin = 1 } })() } catch (e) {}
		  checkEval(String(fin), "1");
});

testCase(6, function () {
var pairs = []
		  outer: for (var i of [1, 2]) {
		    for (var j of [1, 2]) { try { pairs.push(i + "" + j) } finally { continue outer } }
		  }
		  checkEval(pairs.join(), "11,21");
});

;__ce.end(undefined);
