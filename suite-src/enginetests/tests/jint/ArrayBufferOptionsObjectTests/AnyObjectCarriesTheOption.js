/*---
description: jint ArrayBufferOptionsObjectTests::AnyObjectCarriesTheOption
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(new ArrayBuffer(8, new Proxy({ maxByteLength: 16 }, {})).maxByteLength, "16");
});

testCase(1, function () {
checkEval(new ArrayBuffer(8, Object.assign(function () {}, { maxByteLength: 16 })).maxByteLength, "16");
});

testCase(2, function () {
checkEval(new ArrayBuffer(8, Object.assign([], { maxByteLength: 16 })).maxByteLength, "16");
});

testCase(3, function () {
checkEval(new SharedArrayBuffer(8, new Proxy({ maxByteLength: 16 }, {})).maxByteLength, "16");
});

testCase(4, function () {
checkEval(new SharedArrayBuffer(8, Object.assign(function () {}, { maxByteLength: 16 })).maxByteLength, "16");
});

testCase(5, function () {
checkEval(new SharedArrayBuffer(8, Object.assign([], { maxByteLength: 16 })).maxByteLength, "16");
});

;__ce.end(undefined);
