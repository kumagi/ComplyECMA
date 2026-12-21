/*---
description: go-quickjs TestJSONStringifySpace
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify({a: 1}, null, new Number(3)) === JSON.stringify({a: 1}, null, 3), "true");
});

testCase(1, function () {
checkEval(JSON.stringify({a: 1}, null, new String("--")) === JSON.stringify({a: 1}, null, "--"), "true");
});

testCase(2, function () {
checkEval(JSON.stringify({a: 1}, null, 5.9) === JSON.stringify({a: 1}, null, 5), "true");
});

testCase(3, function () {
checkEval(JSON.stringify({a: 1}, null, 100) === JSON.stringify({a: 1}, null, 10), "true");
});

testCase(4, function () {
checkEval(JSON.stringify({a: 1}, null, -1.99999) === JSON.stringify({a: 1}, null, 0), "true");
});

testCase(5, function () {
checkEval(JSON.stringify({a: 1}, null, 0), "{\"a\":1}");
});

testCase(6, function () {
checkEval(JSON.stringify({a: 1}, null, "é".repeat(20)).split("\n")[1].length, "16");
});

;__ce.end(undefined);
