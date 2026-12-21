/*---
description: go-quickjs TestJumpsOutOfBlocksCloseCapturedBindings
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var k = []; for (var i = 0; i < 3; i++) { let x = i; k.push(() => x); if (i == 1) continue }; checkEval(k.map(f => f()).join(), "0,1,2");
});

testCase(1, function () {
checkEval((function () { var k = []; for (var i = 0; i < 3; i++) { let x = i; k.push(() => x); if (i == 1) continue }; return k.map(f => f()).join() })(), "0,1,2");
});

testCase(2, function () {
var k = []; for (var i = 0; i < 3; i++) { let x = i; if (i == 1) continue; k.push(() => x) }; checkEval(k.map(f => f()).join(), "0,2");
});

testCase(3, function () {
checkEval((function () { var k = []; for (var i = 0; i < 3; i++) { let x = i; if (i == 1) continue; k.push(() => x) }; return k.map(f => f()).join() })(), "0,2");
});

testCase(4, function () {
var k = []; for (var i = 0; i < 3; i++) { { let x = i; k.push(() => x); if (i == 1) continue } }; checkEval(k.map(f => f()).join(), "0,1,2");
});

testCase(5, function () {
checkEval((function () { var k = []; for (var i = 0; i < 3; i++) { { let x = i; k.push(() => x); if (i == 1) continue } }; return k.map(f => f()).join() })(), "0,1,2");
});

testCase(6, function () {
var k = []; var i = 0; while (i < 3) { let x = i; k.push(() => x); i++; if (i == 2) continue }; checkEval(k.map(f => f()).join(), "0,1,2");
});

testCase(7, function () {
checkEval((function () { var k = []; var i = 0; while (i < 3) { let x = i; k.push(() => x); i++; if (i == 2) continue }; return k.map(f => f()).join() })(), "0,1,2");
});

testCase(8, function () {
var k = []; var i = 0; do { let x = i; k.push(() => x); i++; if (i == 2) continue } while (i < 3); checkEval(k.map(f => f()).join(), "0,1,2");
});

testCase(9, function () {
checkEval((function () { var k = []; var i = 0; do { let x = i; k.push(() => x); i++; if (i == 2) continue } while (i < 3); return k.map(f => f()).join() })(), "0,1,2");
});

testCase(10, function () {
var k = []; for (var q of [0, 1, 2]) { let x = q; k.push(() => x); if (q == 1) continue }; checkEval(k.map(f => f()).join(), "0,1,2");
});

testCase(11, function () {
checkEval((function () { var k = []; for (var q of [0, 1, 2]) { let x = q; k.push(() => x); if (q == 1) continue }; return k.map(f => f()).join() })(), "0,1,2");
});

testCase(12, function () {
var k = []; for (var q in [0, 1, 2]) { let x = q; k.push(() => x); if (q == 1) continue }; checkEval(k.map(f => f()).join(), "0,1,2");
});

testCase(13, function () {
checkEval((function () { var k = []; for (var q in [0, 1, 2]) { let x = q; k.push(() => x); if (q == 1) continue }; return k.map(f => f()).join() })(), "0,1,2");
});

testCase(14, function () {
var k = []; o: for (var j = 0; j < 2; j++) for (var i = 0; i < 3; i++) { let x = i + 10 * j; k.push(() => x); if (i == 1) continue o }; checkEval(k.map(f => f()).join(), "0,1,10,11");
});

testCase(15, function () {
checkEval((function () { var k = []; o: for (var j = 0; j < 2; j++) for (var i = 0; i < 3; i++) { let x = i + 10 * j; k.push(() => x); if (i == 1) continue o }; return k.map(f => f()).join() })(), "0,1,10,11");
});

testCase(16, function () {
var k = []; for (var j = 0; j < 2; j++) for (;;) { let x = j; k.push(() => x); break }; checkEval(k.map(f => f()).join(), "0,1");
});

testCase(17, function () {
checkEval((function () { var k = []; for (var j = 0; j < 2; j++) for (;;) { let x = j; k.push(() => x); break }; return k.map(f => f()).join() })(), "0,1");
});

testCase(18, function () {
var k = []; for (var i = 0; i < 3; i++) { b: { let x = i; k.push(() => x); break b } }; checkEval(k.map(f => f()).join(), "0,1,2");
});

testCase(19, function () {
checkEval((function () { var k = []; for (var i = 0; i < 3; i++) { b: { let x = i; k.push(() => x); break b } }; return k.map(f => f()).join() })(), "0,1,2");
});

testCase(20, function () {
var k = []; for (var i = 0; i < 3; i++) switch (i) { default: let x = i; k.push(() => x); break }; checkEval(k.map(f => f()).join(), "0,1,2");
});

testCase(21, function () {
checkEval((function () { var k = []; for (var i = 0; i < 3; i++) switch (i) { default: let x = i; k.push(() => x); break }; return k.map(f => f()).join() })(), "0,1,2");
});

testCase(22, function () {
var k = []; for (var i = 0; i < 3; i++) { try { let x = i; k.push(() => x); continue } finally {} }; checkEval(k.map(f => f()).join(), "0,1,2");
});

testCase(23, function () {
checkEval((function () { var k = []; for (var i = 0; i < 3; i++) { try { let x = i; k.push(() => x); continue } finally {} }; return k.map(f => f()).join() })(), "0,1,2");
});

testCase(24, function () {
var k = []; for (var i = 0; i < 3; i++) { try { let x = i; k.push(() => x); throw 0 } catch (e) {} }; checkEval(k.map(f => f()).join(), "0,1,2");
});

testCase(25, function () {
checkEval((function () { var k = []; for (var i = 0; i < 3; i++) { try { let x = i; k.push(() => x); throw 0 } catch (e) {} }; return k.map(f => f()).join() })(), "0,1,2");
});

testCase(26, function () {
var k = []; for (var i = 0; i < 3; i++) try { { const x = i; k.push(() => x); if (i < 5) throw 0 } } catch {}; checkEval(k.map(f => f()).join(), "0,1,2");
});

testCase(27, function () {
checkEval((function () { var k = []; for (var i = 0; i < 3; i++) try { { const x = i; k.push(() => x); if (i < 5) throw 0 } } catch {}; return k.map(f => f()).join() })(), "0,1,2");
});

testCase(28, function () {
var k = []; for (let i = 0; i < 3; i++) { let x = i; k.push(() => x + ":" + i); if (i == 1) continue }; checkEval(k.map(f => f()).join(), "0:0,1:1,2:2");
});

testCase(29, function () {
checkEval((function () { var k = []; for (let i = 0; i < 3; i++) { let x = i; k.push(() => x + ":" + i); if (i == 1) continue }; return k.map(f => f()).join() })(), "0:0,1:1,2:2");
});

testCase(30, function () {
var k = []; for (let j = 0; j < 2; j++) for (let i = 0; ; i++) { let x = i + j; k.push(() => x + ":" + i + ":" + j); break }; checkEval(k.map(f => f()).join(), "0:0:0,1:0:1");
});

testCase(31, function () {
checkEval((function () { var k = []; for (let j = 0; j < 2; j++) for (let i = 0; ; i++) { let x = i + j; k.push(() => x + ":" + i + ":" + j); break }; return k.map(f => f()).join() })(), "0:0:0,1:0:1");
});

testCase(32, function () {
var k = []; o: for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { let x = i + 10 * j; k.push(() => x + ":" + j); if (i == 1) continue o }; checkEval(k.map(f => f()).join(), "0:0,1:0,10:1,11:1");
});

testCase(33, function () {
checkEval((function () { var k = []; o: for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) { let x = i + 10 * j; k.push(() => x + ":" + j); if (i == 1) continue o }; return k.map(f => f()).join() })(), "0:0,1:0,10:1,11:1");
});

testCase(34, function () {
var k = []; function* g() { for (var i = 0; i < 3; i++) { let x = i; k.push(() => x); yield; if (i == 1) continue } } for (var _ of g());; checkEval(k.map(f => f()).join(), "0,1,2");
});

testCase(35, function () {
checkEval((function () { var k = []; function* g() { for (var i = 0; i < 3; i++) { let x = i; k.push(() => x); yield; if (i == 1) continue } } for (var _ of g());; return k.map(f => f()).join() })(), "0,1,2");
});

;__ce.end(undefined);
