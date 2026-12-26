/*---
description: njs unit::Non_standard_ECMA_262_features_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Error('e').name + ': ' + Error('e').message, "Error: e");
});

testCase(1, function () {
checkEval(Error(1), "Error: 1");
});

testCase(2, function () {
checkEval(Error.__proto__ == Function.prototype, "true");
});

testCase(3, function () {
checkEval(Error.prototype.name, "Error");
});

testCase(4, function () {
checkEval(Error.prototype.message, "");
});

testCase(5, function () {
checkEval(Error.prototype.constructor == Error, "true");
});

testCase(6, function () {
checkEval(Error.prototype.hasOwnProperty('constructor'), "true");
});

testCase(7, function () {
checkEval(Error().__proto__ == Error.prototype, "true");
});

testCase(8, function () {
checkEval(Error().__proto__.__proto__ == Object.prototype, "true");
});

testCase(9, function () {
Error.prototype.message = 'm';Error.prototype.name = 'n';checkEval(new Error(), "n: m");
});

;__ce.end(undefined);
