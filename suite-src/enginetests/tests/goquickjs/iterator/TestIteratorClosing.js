/*---
description: go-quickjs TestIteratorClosing
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var closed = false;
	  function* g() { try { yield 1; yield 2; } finally { closed = true; } }
	  for (const x of g()) break; checkEval(String(closed), "true");
});

testCase(1, function () {
var closed = false;
	  function* g() { try { yield 1; yield 2; } finally { closed = true; } }
	  try { for (const x of g()) { throw 0; } } catch (e) {} checkEval(String(closed), "true");
});

testCase(2, function () {
var closed = false;
	  function* g() { try { yield 1; yield 2; } finally { closed = true; } }
	  (function () { for (const x of g()) return; })(); checkEval(String(closed), "true");
});

testCase(3, function () {
var closed = false;
	  function* g() { try { yield 1; yield 2; } finally { closed = true; } }
	  outer: for (const x of g()) break outer; checkEval(String(closed), "true");
});

testCase(4, function () {
var closed = false;
	  function* g() { try { yield 1; yield 2; } finally { closed = true; } }
	  outer: for (const x of [1,2]) { for (const y of g()) break outer; } checkEval(String(closed), "true");
});

testCase(5, function () {
var closed = false;
	  function* g() { try { yield 1; yield 2; } finally { closed = true; } }
	  var [a] = g(); checkEval(String(closed), "true");
});

testCase(6, function () {
var closed = false;
	  function* g() { try { yield 1; yield 2; } finally { closed = true; } }
	  function f([a]) {} f(g()); checkEval(String(closed), "true");
});

testCase(7, function () {
var closed = false;
	  function* g() { try { yield 1; yield 2; } finally { closed = true; } }
	  var it = g(); it.next(); it.return(9); checkEval(String(closed), "true");
});

testCase(8, function () {
var closed = false;
	  function* g() { try { yield 1; yield 2; } finally { closed = true; } }
	  for (const x of g()) {} checkEval(String(closed), "true");
});

;__ce.end(undefined);
