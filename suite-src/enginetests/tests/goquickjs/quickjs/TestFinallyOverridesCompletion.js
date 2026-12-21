/*---
description: go-quickjs TestFinallyOverridesCompletion
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var c = 0, fin = 0
		  do {
		    try { c += 1; break } catch (e) {} finally { fin = 1; continue }
		    fin = -1
		    c += 2
		  } while (c < 2)
		  checkEval(fin + "," + c, "1,2");
});

testCase(1, function () {
var c = 0, fin = 0
		  do {
		    try { c += 1; throw "x" } catch (e) { break } finally { fin = 1; continue }
		    c += 2
		  } while (c < 2)
		  checkEval(fin + "," + c, "1,2");
});

testCase(2, function () {
var r = ""
		  for (var i = 0; i < 3; i++) { try { r += "t"; continue } finally { r += "f" } }
		  checkEval(r, "tftftf");
});

testCase(3, function () {
var r = ""
		  outer: for (var i = 0; i < 2; i++) { try { break outer } finally { r += "f" } }
		  checkEval(r, "f");
});

testCase(4, function () {
var r = ""
		  for (var i = 0; i < 1; i++) {
		    try { try { break } finally { r += "i" } } finally { r += "o" }
		  }
		  checkEval(r, "io");
});

;__ce.end(undefined);
