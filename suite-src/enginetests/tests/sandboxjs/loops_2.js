/*---
description: SandboxJS loops_2
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
outer: for(let i = 0; i < 3; i++) { for(let j = 0; j < 3; j++) { if(i === 1 && j === 1) break outer; } } return 'done'
})(), "done");
});

testCase(1, function () {
checkEval((function () {
let hits = ""; outer: for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) { hits += `${i}${j}|`; continue outer; } } return hits;
})(), "00|10|20|");
});

testCase(2, function () {
checkEval((function () {
let out = ""; outer: { out += "a"; break outer; out += "b"; } return out;
})(), "a");
});

testCase(3, function () {
checkEval((function () {
let out = ""; outer: switch (1) { case 1: out = "ok"; break outer; default: out = "bad"; } return out;
})(), "ok");
});

testCase(4, function () {
checkEval((function () {
let out = ""; outer: inner: for (let i = 0; i < 3; i++) { out += i; if (i < 2) continue outer; out += "!"; } return out;
})(), "012!");
});

testCase(5, function () {
checkEval((function () {
let out = ""; outer: inner: for (let i = 0; i < 3; i++) { out += i; if (i < 2) continue inner; out += "!"; } return out;
})(), "012!");
});

testCase(6, function () {
checkEval((function () {
let out = ""; first: second: { out += "a"; break first; out += "b"; } return out;
})(), "a");
});

testCase(7, function () {
checkEval((function () {
let out = ""; first: second: switch (1) { case 1: out += "a"; break second; default: out += "b"; } return out;
})(), "a");
});

testCase(8, function () {
checkEval((function () {
let out = ""; outer: if (true) { out += "a"; break outer; out += "b"; } return out;
})(), "a");
});

testCase(9, function () {
checkEval((function () {
let out = ""; outer: try { out += "a"; break outer; } finally { out += "f"; } return out;
})(), "af");
});

testCase(10, function () {
checkEval((function () {
let out = ""; outer: while (true) { out += "a"; break outer; } return out;
})(), "a");
});

testCase(11, function () {
checkEval((function () {
let out = ""; outer: do { out += "a"; continue outer; out += "b"; } while (false); return out;
})(), "a");
});

testCase(12, function () {
checkEval((function () {
let out = ""; outer: for (const value of [1, 2, 3]) { out += value; if (value === 2) break outer; } return out;
})(), "12");
});

testCase(13, function () {
checkEval((function () {
let out = ""; outer: for (const key in { a: 1, b: 2, c: 3 }) { out += key; if (key === "b") break outer; } return out;
})(), "ab");
});

testCase(14, function () {
checkEval((function () {
let hits = ""; outer: for (let i = 0; i < 3; i++) { switch (i) { case 1: hits += "s"; continue outer; default: hits += i; } hits += "|"; } return hits;
})(), "0|s2|");
});

;__ce.end(undefined);
