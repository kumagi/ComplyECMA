/*---
description: go-quickjs TestDestructuringRest
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
const [a, ...r] = [1,2,3]; checkEval(r.join(","), "2,3");
});

testCase(1, function () {
const [a, ...r] = [1]; checkEval(r.length, "0");
});

testCase(2, function () {
const {a, ...r} = {a:1,b:2,c:3}; checkEval(JSON.stringify(r), "{\"b\":2,\"c\":3}");
});

testCase(3, function () {
const {a, ...r} = {a:1}; checkEval(JSON.stringify(r), "{}");
});

testCase(4, function () {
function f([a, ...r]) { return r.length; } checkEval(f([1,2,3]), "2");
});

testCase(5, function () {
function f({a, ...r}) { return Object.keys(r).join(","); } checkEval(f({a:1,b:2}), "b");
});

;__ce.end(undefined);
