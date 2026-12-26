/*---
description: SandboxJS loops
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
let x; for(let i = 0; i < 2; i++){ x = i }; return x;
})(), "1");
});

testCase(1, function () {
checkEval((function () {
let x; for(let i = 0; i < 2; i++){ x = i; break; }; return x;
})(), "0");
});

testCase(2, function () {
checkEval((function () {
let x; for(let i = 0; i < 2; i++){ x = i; continue; x++ }; return x;
})(), "1");
});

testCase(3, function () {
checkEval((function () {
let sum = 0; for (let i = 0; i < 5; i++) { if (i === 2) continue; sum += i; }; return sum;
})(), "8");
});

testCase(4, function () {
checkEval((function () {
let sum = 0; for (let i = 0; i < 10; i++) { if (i === 3) break; sum += i; }; return sum;
})(), "3");
});

testCase(5, function () {
checkEval((function () {
let sum = 0; for (let i = 0; i < 5; i++) { if (i > 0) { if (i === 2) continue; } sum += i; }; return sum;
})(), "8");
});

testCase(6, function () {
checkEval((function () {
let sum = 0; for (let i = 0; i < 5; i++) { if (i === 2) { continue; } sum += i; }; return sum;
})(), "8");
});

testCase(7, function () {
checkEval((function () {
let x = 0; while (x < 5) { x++; if (x === 3) continue; if (x === 4) break; }; return x;
})(), "4");
});

testCase(8, function () {
checkEval((function () {
let x = 2; while(--x){ }; return x;
})(), "0");
});

testCase(9, function () {
checkEval((function () {
let x = 1; do {x++} while(x < 1); return x;
})(), "2");
});

testCase(10, function () {
checkEval((function () {
for(let i of [1,2]){ return i };
})(), "1");
});

testCase(11, function () {
checkEval((function () {
let arr = [1,2]; for(let i of arr){ return i };
})(), "1");
});

testCase(12, function () {
checkEval((function () {
for(let i in [1,2]){ return i };
})(), "0");
});

testCase(13, function () {
checkEval((function () {
let i = 1; {let j = 1; i += j;}; return i
})(), "2");
});

testCase(14, function () {
checkEval((function () {
let c = 0; for (let i = 0; i < 10; i++) {c++} return c
})(), "10");
});

;__ce.end(undefined);
