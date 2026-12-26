/*---
description: njs unit::Labels_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "a:{continue b}");
});

testCase(2, function () {
var r='ok'; a:if(1){break a; r='!ok'}; checkEval(r, "ok");
});

testCase(3, function () {
var r='ok'; a:if(0){break a; r='!ok1'} else {break a; r='!ok2'}; checkEval(r, "ok");
});

testCase(4, function () {
var a = 0; a:{a++}; checkEval(a, "1");
});

testCase(5, function () {
var a = 0; a:{break a; a++}; checkEval(a, "0");
});

testCase(6, function () {
var r = 0; out: for (var i in [1,2,3]) { if (i == 2) {break out;}; r++}; checkEval(r, "2");
});

testCase(7, function () {
var r = 0; out: for (var i = 0; i < 5; i++) { if (i == 2) {break out;}; r++}; checkEval(r, "2");
});

testCase(8, function () {
var l1 = 0, l2 = 0; out: for (var i in [1,2,3]) {   for (var j in [1,2,3]) {     if (i == 1 && j == 1) {break;}    l2++;  }  l1++;}; checkEval([l1, l2], "3,7");
});

testCase(9, function () {
var l1 = 0, l2 = 0; out: for (var i in [1,2,3]) {   for (var j in [1,2,3]) {     if (i == 1 && j == 1) {break out;}    l2++;  }  l1++;}; checkEval([l1, l2], "1,4");
});

testCase(10, function () {
var l1 = 0, l2 = 0; out: for (var i in [1,2,3]) {   for (var j in [1,2,3]) {     if (i == 1 && j == 1) {continue out;}    l2++;  }  l1++;}; checkEval([l1, l2], "2,7");
});

testCase(11, function () {
var l1 = 0, l2 = 0; out: for (var i in [1,2,3]) {   l1++;  switch (i) {     case '1':      break out;    default:  }  l2++;}; checkEval([l1, l2], "2,1");
});

testCase(12, function () {
var l1 = 0, l2 = 0; out: for (var i in [1,2,3]) {   l1++;  switch (i) {     case '1':      continue out;    default:  }  l2++;}; checkEval([l1, l2], "3,2");
});

testCase(13, function () {
var l1 = 0, l2 = 0, i = 0, j; out: while (i < 3) {   j = 0;  while (j < 3) {     if (i == 1 && j == 1) {break out;}    l2++;    j++;  }  l1++;  i++;}; checkEval([l1, l2], "1,4");
});

testCase(14, function () {
var l1 = 0, l2 = 0, i = 0, j; out: while (i < 3) {   j = 0;  while (j < 3) {     if (i == 1 && j == 1) {i++; continue out;}    l2++;    j++;  }  l1++;  i++;}; checkEval([l1, l2], "2,7");
});

;__ce.end(undefined);
