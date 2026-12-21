/*---
description: go-quickjs TestTypedArrayLengthLimits
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { new Uint8Array(4294967296) } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(1, function () {
checkEval((0, eval)("try { new Uint8Array(-1) } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(2, function () {
checkEval((0, eval)("try { new Float64Array(2 ** 53) } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(3, function () {
checkEval((0, eval)("try { new Uint8Array({length: 4294967296}) } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(4, function () {
checkEval((0, eval)("try { new Float64Array({length: 4294967296}) } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(5, function () {
checkEval(String(new Uint8Array(3).length), "3");
});

testCase(6, function () {
checkEval(new Uint8Array({length: 2, 0: 7, 1: 8}).join(","), "7,8");
});

testCase(7, function () {
checkEval(new Uint8Array([1, 2]).join(","), "1,2");
});

testCase(8, function () {
checkEval(new Uint8Array(new Set([1, 2])).join(","), "1,2");
});

testCase(9, function () {
checkEval(Uint8Array.from([1, 2]).join(","), "1,2");
});

testCase(10, function () {
checkEval(String(new Uint8Array({length: 3}).join(",")), "0,0,0");
});

;__ce.end(undefined);
