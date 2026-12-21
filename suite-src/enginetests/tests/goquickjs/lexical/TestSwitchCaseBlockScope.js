/*---
description: go-quickjs TestSwitchCaseBlockScope
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
let x = "outside"
		  var probeExpr, probeSelector, probeStmt
		  switch (probeExpr = function () { return x }, null) {
		    case probeSelector = function () { return x }, null:
		      probeStmt = function () { return x }
		      let x = "inside"
		  }
		  checkEval([probeExpr(), probeSelector(), probeStmt()].join(","), "outside,inside,inside");
});

testCase(1, function () {
switch (1) { case 1: f(); function f() { globalThis.out = "called" } } checkEval(out, "called");
});

testCase(2, function () {
checkEval((0, eval)("try { eval(\"switch (1) { case 1: let a; case 2: let a; }\"); \"no throw\" }\n\t\t  catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(3, function () {
checkEval((0, eval)("switch (1) { case 1: let y = 5; break }\n\t\t  try { y; \"leaked\" } catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(4, function () {
var out = []
		  switch (2) { case 1: out.push("one"); case 2: out.push("two"); default: out.push("d") }
		  checkEval(out.join(","), "two,d");
});

testCase(5, function () {
switch (1) { case 1: { let z = 1 } case 2: { let z = 2 } } checkEval("ok", "ok");
});

;__ce.end(undefined);
