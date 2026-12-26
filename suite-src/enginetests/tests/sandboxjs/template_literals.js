/*---
description: SandboxJS template_literals
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
const a = 1; const b = 2; return `${a} + ${b} = ${a+b}`
})(), "1 + 2 = 3");
});

testCase(1, function () {
checkEval((function () {
const name = 'world'; return `hello ${name}`
})(), "hello world");
});

testCase(2, function () {
checkEval((function () {
function tag(strings, ...values) { return strings[0] + values[0] + strings[1]; } return tag`hello ${"world"}`
})(), "hello world");
});

testCase(3, function () {
checkEval((function () {
function tag(strings, ...values) { return values.reduce((acc, val, i) => acc + val + strings[i + 1], strings[0]); } return tag`a${1}b${2}c${3}d`
})(), "a1b2c3d");
});

testCase(4, function () {
checkEval((function () {
const tagging = () => tag; function tag(strings, ...values) { return values.reduce((acc, val, i) => acc + val + strings[i + 1], strings[0]); } return tagging()`a${1}b${2}c${3}d`
})(), "a1b2c3d");
});

testCase(5, function () {
checkEval((function () {
function tag(strings) { return strings[0]; } return tag`static template`
})(), "static template");
});

testCase(6, function () {
checkEval((function () {
const tag = (strings, ...values) => strings.length; return tag`test`
})(), "1");
});

testCase(7, function () {
checkEval((function () {
const multiply = (strings, a, b) => a * b; return multiply`${2} * ${3}`
})(), "6");
});

testCase(8, function () {
checkEval((function () {
const tag = (s, ...v) => v.length; return tag`${1}${2}${3}`
})(), "3");
});

testCase(9, function () {
checkEval((function () {
const obj = { tag(s, v) { return v * 2; } }; return obj.tag`${5}`
})(), "10");
});

testCase(10, function () {
checkEval((function () {
const tag = s => s.join("-"); return tag`a${"b"}c`
})(), "a-c");
});

testCase(11, function () {
checkEval((function () {
const inner = "world"; return `hello ${`${inner.toUpperCase()}!`}`
})(), "hello WORLD!");
});

testCase(12, function () {
checkEval((function () {
const values = [1, 2]; return `${values.map(v => `${v * 2}`).join(",")}`
})(), "2,4");
});

;__ce.end(undefined);
