/*---
description: jint TypedArrayIntegerConversionTests::EveryWriteLaneWraps
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
const u8 = new Uint8Array(4); u8.fill(1e20); checkEval(u8.join(','), "0,0,0,0");
});

testCase(1, function () {
checkEval(Int16Array.from([1e20, -1e20]).join(','), "0,0");
});

testCase(2, function () {
checkEval(Int32Array.of(1e20).join(','), "1661992960");
});

testCase(3, function () {
checkEval(new Int32Array([1e20, -1e20]).join(','), "1661992960,-1661992960");
});

testCase(4, function () {
const i32 = new Int32Array(2); i32.set(new Float64Array([1e20, -1e20])); checkEval(i32.join(','), "1661992960,-1661992960");
});

testCase(5, function () {
const i32 = new Int32Array(2); i32.set([1e20, -1e20]); checkEval(i32.join(','), "1661992960,-1661992960");
});

testCase(6, function () {
checkEval(new Int32Array(new Float64Array([1e20, -1e20])).join(','), "1661992960,-1661992960");
});

testCase(7, function () {
checkEval(new Int32Array([1]).map(x => 1e20).join(','), "1661992960");
});

testCase(8, function () {
checkEval(new Int32Array([1]).with(0, 1e20).join(','), "1661992960");
});

testCase(9, function () {
const a = new Uint32Array(1); Object.defineProperty(a, 0, { value: -1e20 }); checkEval(a[0], "2632974336");
});

testCase(10, function () {
const a = new Uint16Array(1); Reflect.set(a, 0, 2 ** 64 + 2 ** 12); checkEval(a[0], "4096");
});

;__ce.end(undefined);
