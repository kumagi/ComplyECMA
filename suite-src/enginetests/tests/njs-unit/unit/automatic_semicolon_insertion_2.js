/*---
description: njs unit::automatic_semicolon_insertion_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "(function(){ if(true) return 1;; else return 0; })()");
});

testCase(1, function () {
checkEval((function(){ if(true) return 1
 else return 0; })(), "1");
});

testCase(2, function () {
checkEval((function(){ if(true) return 1
;
 else return 0; })(), "1");
});

testCase(3, function () {
checkThrows("SyntaxError", "function f(n) {if (n) throw 'foo' else return 1}; f(0)");
});

testCase(4, function () {
function f(n) {if (n)
 throw 'foo'
else return 1}; checkEval(f(0), "1");
});

testCase(6, function () {
function f(n) {if (n == 1) throw 'foo'
else if (n == 2) return 1}; checkEval(f(2), "1");
});

testCase(7, function () {
checkThrows("SyntaxError", "(function(){ for (var p in [1] ){ if (1) break else return 0; }})()");
});

testCase(8, function () {
checkEval((function(){ for (var p in [1] ){ if (1) break
 else return 0; }})(), "undefined");
});

testCase(9, function () {
checkEval((function(){ for (var p in [1] ){ if (1) break; else return 0; }})(), "undefined");
});

testCase(10, function () {
checkThrows("SyntaxError", "(function(){ for (var p in [1] ){ if (1) continue else return 0; }})()");
});

testCase(11, function () {
checkEval((function(){ for (var p in [1] ){ if (1) continue
 else return 0; }})(), "undefined");
});

testCase(12, function () {
checkEval((function(){ for (var p in [1] ){ if (1) continue; else return 0; }})(), "undefined");
});

testCase(13, function () {
checkEval((function(x){ if
(x) return -1; else return 0; })(0), "0");
});

testCase(14, function () {
checkEval((function(x){ if
(
x) return -1; else return 0; })(0), "0");
});

;__ce.end(undefined);
