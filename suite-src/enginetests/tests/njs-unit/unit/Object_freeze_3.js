/*---
description: njs unit::Object_freeze_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Object.defineProperty(new RegExp(''), 'a', {value:1}).a, "1");
});

testCase(1, function () {
checkThrows("TypeError", function () {
var r = Object.freeze(new RegExp(''));Object.defineProperty(r, 'a', {value:1}).a
});
});

testCase(5, function () {
var o = Object.freeze({ get x() { return 10; } }); checkEval(o.x, "10");
});

testCase(7, function () {
var o = Object.freeze({ get x() { return 10; } });checkEval(Object.getOwnPropertyDescriptor(o, 'x').writable, "undefined");
});

;__ce.end(undefined);
