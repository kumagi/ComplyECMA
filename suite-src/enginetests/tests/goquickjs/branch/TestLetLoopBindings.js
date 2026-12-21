/*---
description: go-quickjs TestLetLoopBindings
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var s = 0; for (let i = 0; i < 5; i++) s += i; var t = 0; for (const x of [1, 2, 3]) t += x; checkEval(s + " " + t, "10 6");
});

testCase(1, function () {
var fs = []; for (let i = 0; i < 3; i++) fs.push(eval("() => i")); checkEval(fs.map(f => f()).join(), "0,1,2");
});

testCase(2, function () {
var fs = []; for (let i = 0; fs.push(() => i), i < 2; i++) {} checkEval(fs.map(f => f()).join(), "0,1,2");
});

testCase(3, function () {
var fs = []; for (let i = 0; i < 3; fs.push(() => i), i++) {} checkEval(fs.map(f => f()).join(), "1,2,3");
});

testCase(4, function () {
var fs = []; for (let i = 0; i < 3; i++) { function g() { return i } fs.push(g) } checkEval(fs.map(f => f()).join(), "0,1,2");
});

testCase(5, function () {
var fs = []; for (let i = 0; i < 3; i++) { class K { m() { return i } } fs.push(new K) } checkEval(fs.map(k => k.m()).join(), "0,1,2");
});

testCase(6, function () {
var fs = []; for (let i = 0; i < 3; i++) { var o = { get v() { return i } }; fs.push(o) } checkEval(fs.map(o => o.v).join(), "0,1,2");
});

testCase(7, function () {
checkEval((0, eval)("try { for (let i = i; i < 1; i++) {} } catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(8, function () {
checkEval((0, eval)("try { for (let x of [x]) {} } catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(9, function () {
var r = []; for (const x of [1, 2]) { try { y } catch (e) { r.push(e.constructor.name) } let y = x; r.push(y) } checkEval(r.join(), "ReferenceError,1,ReferenceError,2");
});

testCase(10, function () {
var r = []; for (let i = 0; i < 3; i++) { try { j } catch (e) { r.push(e.constructor.name) } let j = i * 2; r.push(j) } checkEval(r.join(), "ReferenceError,0,ReferenceError,2,ReferenceError,4");
});

testCase(11, function () {
var r = []; for (let [a, b] of [[1, 2], [3, 4]]) r.push(a + b); for (const { k } of [{ k: 5 }]) r.push(k); checkEval(r.join(), "3,7,5");
});

testCase(12, function () {
function* g() { for (let i = 0; i < 3; i++) yield i; for (const x of "ab") yield x } checkEval([...g()].join(), "0,1,2,a,b");
});

testCase(13, function () {
var r = []; for (let i = 0; i < 3; i++) { i++; r.push(i) } checkEval(r.join(), "1,3");
});

testCase(14, function () {
var r = []; outer: for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { if (j == 1) continue outer; r.push(i + "" + j) } checkEval(r.join(), "00,10,20");
});

testCase(15, function () {
"use strict"; var r = []; for (const x of [1, 2]) { try { x = 3 } catch (e) { r.push(e.constructor.name) } } checkEval(r.join(), "TypeError,TypeError");
});

;__ce.end(undefined);
