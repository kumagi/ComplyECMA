/*---
description: njs unit::automatic_semicolon_insertion_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function(x){ if
(
x)
return -1; else return 0; })(0), "0");
});

testCase(1, function () {
checkEval((function(x){ if
(
x)
return -1
 else return 0; })(0), "0");
});

testCase(2, function () {
checkEval((function(x){ if
(
x)
return -1
 else
return 0; })(0), "0");
});

;__ce.end(undefined);
