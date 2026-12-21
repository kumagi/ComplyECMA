/*---
description: go-quickjs TestDeadZoneMarks
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var r; { try { f() } catch (e) { r = e.constructor.name } function f() { return y } let y = 1 } checkEval(r, "ReferenceError");
});

testCase(1, function () {
checkEval((0, eval)("try { { let x = x } } catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(2, function () {
checkEval((0, eval)("{ let a = 1, b = a + 1; b }"), "2");
});

testCase(3, function () {
var r; switch (1) { case 0: let y = 1; break; case 1: try { y } catch (e) { r = e.constructor.name } } checkEval(r, "ReferenceError");
});

testCase(4, function () {
checkEval((0, eval)("try { { let { a = a } = {} } } catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(5, function () {
var r = []; for (var i = 0; i < 3; i++) { try { if (i) typeof v; r.push("ok") } catch (e) { r.push(e.constructor.name) } const v = i } checkEval(r.join(), "ok,ReferenceError,ReferenceError");
});

testCase(6, function () {
var r = []; for (var i = 0; i < 2; i++) { try { eval("v"); r.push("read") } catch (e) { r.push(e.constructor.name) } let v = i } checkEval(r.join(), "ReferenceError,ReferenceError");
});

testCase(7, function () {
var r; { { try { z } catch (e) { r = e.constructor.name } } let z = 1 } checkEval(r, "ReferenceError");
});

testCase(8, function () {
var r; { try { new K } catch (e) { r = e.constructor.name } class K { m() { return w } } let w = 1 } checkEval(r, "ReferenceError");
});

testCase(9, function () {
function* g() { for (let i = 0; i < 3; i++) { yield i; const v = i * 10; yield v } } checkEval([...g()].join(), "0,0,1,10,2,20");
});

testCase(10, function () {
function f() { try { q } catch (e) { return e.constructor.name } let q = 1; return q } checkEval(f() + f(), "ReferenceErrorReferenceError");
});

testCase(11, function () {
var s = 0; for (var i = 0; i < 5; i++) { const sq = i * i; let t = sq + 1; s += t } checkEval(s, "35");
});

testCase(12, function () {
var r = []; for (var i = 0; i < 3; i++) { lbl: { if (i == 1) break lbl; let u = i; r.push(u) } } checkEval(r.join(), "0,2");
});

testCase(13, function () {
var r = []; for (const x of [1, 2, 3]) { const y = x * 2; let z; r.push(y, z) } checkEval(r.join(), "2,,4,,6,");
});

testCase(14, function () {
"use strict"; var r = []; for (var i = 0; i < 2; i++) { const c = i; try { c = 5 } catch (e) { r.push(e.constructor.name, c) } } checkEval(r.join(), "TypeError,0,TypeError,1");
});

;__ce.end(undefined);
