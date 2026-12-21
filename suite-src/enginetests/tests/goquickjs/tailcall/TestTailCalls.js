/*---
description: go-quickjs TestTailCalls
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(6, function () {
checkThrows("RangeError", function () {
function f(n) { return n === 0 ? 0 : f(n - 1) } f(100000)
});
});

testCase(7, function () {
checkThrows("RangeError", function () {
"use strict"; function f(n) { try { return n === 0 ? 0 : f(n - 1) } finally {} } f(100000)
});
});

testCase(8, function () {
checkThrows("RangeError", function () {
"use strict"; function f(n) { for (const x of [1]) return n === 0 ? 0 : f(n - 1) } f(100000)
});
});

;__ce.end(undefined);
