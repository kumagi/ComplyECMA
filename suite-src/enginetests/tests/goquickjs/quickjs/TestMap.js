/*---
description: go-quickjs TestMap
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(new Map().set(1,2).get(1), "2");
});

testCase(1, function () {
checkEval(new Map([[1,"a"],[2,"b"]]).size, "2");
});

testCase(2, function () {
checkEval(new Map([[1,"a"]]).has(1), "true");
});

testCase(3, function () {
checkEval(String(new Map().get("missing")), "undefined");
});

testCase(4, function () {
const m = new Map([[1,1]]); m.delete(1); checkEval(m.size, "0");
});

testCase(5, function () {
checkEval(new Map([[1,"a"],[2,"b"]]) .keys().next().value, "1");
});

testCase(6, function () {
const m = new Map(); m.set("z",1); m.set("a",2); checkEval([...m.keys()].join(","), "z,a");
});

testCase(7, function () {
const m = new Map(); m.set(NaN,"n"); checkEval(m.get(NaN), "n");
});

testCase(8, function () {
const m = new Map(); m.set(0,"z"); checkEval(m.get(-0), "z");
});

testCase(9, function () {
const m = new Map(); m.set({}, 1); checkEval(String(m.get({})), "undefined");
});

testCase(10, function () {
const k = {}; const m = new Map(); m.set(k,1); checkEval(m.get(k), "1");
});

testCase(11, function () {
let s = ""; new Map([[1,"a"],[2,"b"]]).forEach((v,k) => s += k+v); checkEval(s, "1a2b");
});

testCase(12, function () {
checkEval(Object.prototype.toString.call(new Map()), "[object Map]");
});

testCase(13, function () {
let n = 0; for (const [k,v] of new Map([[1,2],[3,4]])) n += k+v; checkEval(n, "10");
});

;__ce.end(undefined);
