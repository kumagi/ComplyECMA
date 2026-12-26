/*---
description: njs unit::Labels_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var l1 = 0, l2 = 0, i = 0, j; out: do {   j = 0;  do {     if (i == 1 && j == 1) {break out;}    l2++;    j++;  } while (j < 3)  l1++;  i++;} while (i < 3); checkEval([l1, l2], "1,4");
});

testCase(1, function () {
var l1 = 0, l2 = 0, i = 0, j; out: do {   j = 0;  do {     if (i == 1 && j == 1) {i++; continue out;}    l2++;    j++;  } while (j < 3)  l1++;  i++;} while (i < 3); checkEval([l1, l2], "2,7");
});

testCase(9, function () {
checkThrows("SyntaxError", "a:{ try { try { continue a; } catch (e) {} finally {} }     catch (e) {} finally {}; }");
});

testCase(10, function () {
var i = 0, j = 0, r = 0;out1: while (i < 3) {   i++;  out2: while (j < 3) {       j++; try { break out1; } catch (e) {} finally {r++}  }}; checkEval([i, j, r], "1,1,1");
});

testCase(11, function () {
var i = 0, j = 0, r = 0;out1: while (i < 3) {   i++;  out2: while (j < 3) {       j++; try { continue out1; } catch (e) {} finally {r++}  }}; checkEval([i, j, r], "3,3,3");
});

testCase(12, function () {
var c=0,fin=0;try { while (c < 2) {    try { c += 1; throw 'e';}    finally { fin = 1; break;}    fin = -1;    c += 2; }} catch(e) {c = 10;}; checkEval([c, fin], "1,1");
});

testCase(13, function () {
function v1() {function v2 () {}v3:;1;} checkEval(v1(), "undefined");
});

testCase(14, function () {
function v1() {function v2 () {}v3:;} checkEval(v1(), "undefined");
});

;__ce.end(undefined);
