/*---
description: go-quickjs TestBlockFunctionAliasKeepsItsBinding
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
{ function ref(x) { return x + 1 } var r = ref(1) } checkEval(String(r), "2");
});

testCase(1, function () {
{ function ref(x) { return x + 1 } } checkEval(String(ref(1)), "2");
});

testCase(4, function () {
{ function a() { return 1 } function b() { return 2 }
		  var r = a() + b() } checkEval(String(r), "3");
});

;__ce.end(undefined);
