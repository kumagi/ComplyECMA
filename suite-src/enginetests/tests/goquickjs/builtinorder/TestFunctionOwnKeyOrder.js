/*---
description: go-quickjs TestFunctionOwnKeyOrder
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class C { static [1]() {} static [2]() {} static a() {} static c() {} }
		  checkEval(Object.getOwnPropertyNames(C).join(","), "1,2,length,name,prototype,a,c");
});

testCase(2, function () {
var o = {[2]: 1, b: 2, [0]: 3, a: 4}
		  checkEval(Object.getOwnPropertyNames(o).join(","), "0,2,b,a");
});

testCase(4, function () {
checkEval(Object.getOwnPropertyNames(() => {}).join(","), "length,name");
});

;__ce.end(undefined);
