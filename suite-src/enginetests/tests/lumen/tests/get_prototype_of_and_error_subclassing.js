/*---
description: lumen tests::get_prototype_of_and_error_subclassing
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
Object.getPrototypeOf(Symbol()) === Symbol.prototype
;
checkEval(Object.getPrototypeOf(1n) === Object.getPrototypeOf(2n), "true");
checkEval(Object.getPrototypeOf(TypeError) === Error, "true");
checkEval(Object.getPrototypeOf(RangeError) === Error, "true");
checkEval(Object.getPrototypeOf(AggregateError) === Error, "true");
checkEval(Object.getPrototypeOf(Error) === Function.prototype, "true");
checkEval(new TypeError() instanceof Error, "true");
});

testCase(1, function () {
checkThrows("TypeError", function () {
Object.getPrototypeOf(null)
});
});

;__ce.end(undefined);
