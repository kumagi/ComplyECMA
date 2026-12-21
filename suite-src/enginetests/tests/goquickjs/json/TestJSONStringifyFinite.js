/*---
description: go-quickjs TestJSONStringifyFinite
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(JSON.stringify(Number.MAX_VALUE), "1.7976931348623157e+308");
});

testCase(1, function () {
checkEval(JSON.stringify([Number.MAX_VALUE, -Number.MAX_VALUE, 1.75e308, 5e-324, -0]), "[1.7976931348623157e+308,-1.7976931348623157e+308,1.75e+308,5e-324,0]");
});

testCase(2, function () {
checkEval(JSON.stringify({a: Number.MAX_VALUE}), "{\"a\":1.7976931348623157e+308}");
});

testCase(3, function () {
checkEval(JSON.stringify([Infinity, -Infinity, NaN, Number.MAX_VALUE * 2]), "[null,null,null,null]");
});

;__ce.end(undefined);
