/*---
description: go-quickjs TestDeadZoneIsCatchable
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var r; try { x } catch (e) { r = e.constructor.name } let x; checkEval(r, "ReferenceError");
});

testCase(1, function () {
var r; try { x = 1 } catch (e) { r = e.constructor.name } let x; checkEval(r, "ReferenceError");
});

testCase(2, function () {
function f() { try { x } catch (e) { return e.constructor.name } let x; }
		  checkEval(f(), "ReferenceError");
});

testCase(3, function () {
function f() { try { x = 1 } catch (e) { return e.constructor.name } let x; }
		  checkEval(f(), "ReferenceError");
});

testCase(4, function () {
function o() {
		    function i() { try { y } catch (e) { return e.constructor.name } }
		    var r = i(); let y; return r;
		  } checkEval(o(), "ReferenceError");
});

testCase(5, function () {
function o() {
		    function i() { try { y = 1 } catch (e) { return e.constructor.name } }
		    var r = i(); let y; return r;
		  } checkEval(o(), "ReferenceError");
});

testCase(6, function () {
function o() {
		    function i() { try { y = 1 } catch (e) { return e.constructor.name } }
		    var r = i(); const y = 2; return r;
		  } checkEval(o(), "ReferenceError");
});

testCase(7, function () {
function o() {
		    const y = 1;
		    function i() { try { y = 2 } catch (e) { return e.constructor.name } }
		    return i();
		  } checkEval(o(), "TypeError");
});

testCase(8, function () {
var n = 0, r;
		  try { for ([x] of [[]]) { n += 1 } } catch (e) { r = e.constructor.name }
		  let x; checkEval(r + "," + n, "ReferenceError,0");
});

testCase(9, function () {
function o() { let y; function i() { y = 3 } i(); return y } checkEval(String(o()), "3");
});

;__ce.end(undefined);
