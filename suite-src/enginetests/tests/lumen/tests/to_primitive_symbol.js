/*---
description: lumen tests::to_primitive_symbol
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o={[Symbol.toPrimitive](h){return h}}; o + ''
;
var o={[Symbol.toPrimitive](h){return h}}; checkEval(String(o), "string");
var o={[Symbol.toPrimitive](){return 5}}; checkEval(o + 1, "6");
var o={[Symbol.toPrimitive](){return 5n}}; checkEval(o + 1n, "6");
var o={[Symbol.toPrimitive](){return 42}}; checkEval(Number(o), "42");
var o={valueOf(){return 9}}; checkEval(o + 1, "10");
});

testCase(1, function () {
checkThrows("TypeError", function () {
var o={[Symbol.toPrimitive](){return {}}}; o+1
});
});

;__ce.end(undefined);
