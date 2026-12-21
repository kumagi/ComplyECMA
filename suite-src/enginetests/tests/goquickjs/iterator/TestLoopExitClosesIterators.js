/*---
description: go-quickjs TestLoopExitClosesIterators
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var log = []
		  function* g(n) { try { yield n; yield n } finally { log.push("c" + n) } }
		  outer: for (var a of g(1)) { for (var b of g(2)) { break outer } }
		  checkEval(log.join(","), "c2,c1");
});

testCase(1, function () {
var log = []
		  function* g(n) { try { yield n; yield n } finally { log.push("c" + n) } }
		  outer: for (var a of g(1)) { for (var b of g(2)) { continue outer } }
		  checkEval(log.join(","), "c2,c2,c1");
});

testCase(2, function () {
var r = 0
		  outer: for (var a of [1, 2]) { for (var b of [3, 4]) { r++; continue outer } }
		  checkEval(String(r), "2");
});

testCase(3, function () {
var r = []
		  outer: for (var a of [1, 2]) { switch (a) { case 1: r.push("a"); break outer } }
		  checkEval(r.join(",") + "|done", "a|done");
});

testCase(4, function () {
function f() { var o = {x: 1}; L: with (o) { break L } return typeof x }
		  checkEval(f(), "undefined");
});

testCase(5, function () {
checkEval((0, eval)("var it = {[Symbol.iterator]() { return {\n\t\t    next() { return {done: false, value: 1} },\n\t\t    return() { return 0 },\n\t\t  }}}\n\t\t  try { for (var x of it) break; \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(6, function () {
checkEval((0, eval)("var it = {[Symbol.iterator]() { return {\n\t\t    next() { return {done: false, value: 1} },\n\t\t    return() { throw new RangeError() },\n\t\t  }}}\n\t\t  try { for (var x of it) break; \"no throw\" } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(7, function () {
checkEval((0, eval)("var it = {[Symbol.iterator]() { return {\n\t\t    next() { return {done: false, value: 1} },\n\t\t    return: 1,\n\t\t  }}}\n\t\t  try { for (var x of it) break; \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(8, function () {
checkEval((0, eval)("var it = {[Symbol.iterator]() { return {\n\t\t    next() { return {done: false, value: 1} },\n\t\t    return() { throw new RangeError() },\n\t\t  }}}\n\t\t  try { for (var x of it) { throw new EvalError() } } catch (e) { e.constructor.name }"), "EvalError");
});

testCase(9, function () {
checkEval((0, eval)("var it = {[Symbol.iterator]() { return {\n\t\t    next() { return {done: false, value: 1} },\n\t\t  }}}\n\t\t  try { for (var x of it) break; \"no throw\" } catch (e) { e.constructor.name }"), "no throw");
});

;__ce.end(undefined);
