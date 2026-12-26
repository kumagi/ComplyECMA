/*---
description: njs unit::Jan_1_1_8
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
Date.prototype[Symbol.toPrimitive].call(86, 'string')
});
});

testCase(1, function () {
checkThrows("TypeError", function () {
Date.prototype[Symbol.toPrimitive].call('', 'string')
});
});

testCase(2, function () {
checkThrows("TypeError", function () {
Date.prototype[Symbol.toPrimitive].call(true, 'string')
});
});

;__ce.end(undefined);
