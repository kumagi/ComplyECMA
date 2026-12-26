/*---
description: SandboxJS switch
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
let a = 1; let b = 2; switch(1) {case a: b = 1; case b: return b; default: return 0;}
})(), "1");
});

testCase(1, function () {
checkEval((function () {
let b = 1; switch(1) {case 1: b = 2; break; case 2: b = 3; default: b = 4}; return b
})(), "2");
});

testCase(2, function () {
checkEval((function () {
let b = 1; switch(3) {case 1: b = 2; break; case 2: b = 3; default: b = 4}; return b
})(), "4");
});

testCase(3, function () {
checkEval((function () {
let b = 1; switch(1) {case 1:b = 2; case 2: b = 3; default: b = 4}; return b
})(), "4");
});

testCase(4, function () {
checkEval((function () {
let a = 1; switch(a) {case 1: return 2}; return 1
})(), "2");
});

testCase(5, function () {
checkEval((function () {
switch (1) { case 1: { return 42; } default: return 0; }
})(), "42");
});

testCase(6, function () {
checkEval((function () {
switch (1) { case 1: case 2: return 7; default: return 0; }
})(), "7");
});

;__ce.end(undefined);
