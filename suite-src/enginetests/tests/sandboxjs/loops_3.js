/*---
description: SandboxJS loops_3
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
let hits = ""; outer: for (let i = 0; i < 3; i++) { inner: for (let j = 0; j < 3; j++) { if (j === 1) break inner; if (i === 2) break outer; hits += `${i}${j}|`; } } return hits;
})(), "00|10|");
});

testCase(1, function () {
checkEval((function () {
let log = ""; outer: { try { log += "a"; break outer; } finally { log += "f"; } log += "x"; } return log;
})(), "af");
});

testCase(2, function () {
checkEval((function () {
let log = ""; outer: for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) { try { log += `${i}${j}|`; if (j === 1) break; } finally { if (j === 1) continue outer; } log += "x"; } log += "y"; } return log;
})(), "00|x01|10|x11|20|x21|");
});

testCase(3, function () {
checkEval((function () {
let log = ""; outer: for (let i = 0; i < 3; i++) { try { switch (i) { case 2: log += "b"; break outer; default: log += i; } } finally { log += "f"; } log += "x"; } return log;
})(), "0fx1fxbf");
});

testCase(4, function () {
checkEval((function () {
for(let i = 0, j = 10; i < 3; i++, j--) { } return 'done'
})(), "done");
});

testCase(5, function () {
checkEval((function () {
let i = 0; for (; i < 3;) { i++; } return i;
})(), "3");
});

testCase(6, function () {
checkEval((function () {
let i = 0; for (;;) { i++; if (i === 3) break; } return i;
})(), "3");
});

testCase(7, function () {
checkEval((function () {
let total = 0; for (; total < 3; total++) {} return total;
})(), "3");
});

testCase(8, function () {
checkEval((function () {
let x = 0; do x++; while (x < 3); return x;
})(), "3");
});

;__ce.end(undefined);
