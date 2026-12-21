/*---
description: go-quickjs TestFloat16
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var d = new DataView(new ArrayBuffer(8)); d.setFloat16(0, 1.5); checkEval(String(d.getFloat16(0)), "1.5");
});

testCase(1, function () {
var d = new DataView(new ArrayBuffer(8)); d.setFloat16(0, 0.1); checkEval(String(d.getFloat16(0)), "0.0999755859375");
});

testCase(2, function () {
var d = new DataView(new ArrayBuffer(8)); d.setFloat16(0, Infinity); checkEval(String(d.getFloat16(0)), "Infinity");
});

testCase(3, function () {
var d = new DataView(new ArrayBuffer(8)); d.setFloat16(0, -Infinity); checkEval(String(d.getFloat16(0)), "-Infinity");
});

testCase(4, function () {
var d = new DataView(new ArrayBuffer(8)); d.setFloat16(0, NaN); checkEval(String(d.getFloat16(0)), "NaN");
});

testCase(5, function () {
var d = new DataView(new ArrayBuffer(8)); d.setFloat16(0, -0); checkEval(String(1 / d.getFloat16(0)), "-Infinity");
});

testCase(6, function () {
var d = new DataView(new ArrayBuffer(8)); d.setFloat16(0, 65504); checkEval(String(d.getFloat16(0)), "65504");
});

testCase(7, function () {
var d = new DataView(new ArrayBuffer(8)); d.setFloat16(0, 65520); checkEval(String(d.getFloat16(0)), "Infinity");
});

testCase(8, function () {
var d = new DataView(new ArrayBuffer(8)); d.setFloat16(0, 6.103515625e-5); checkEval(String(d.getFloat16(0)), "0.00006103515625");
});

testCase(9, function () {
var d = new DataView(new ArrayBuffer(8)); d.setFloat16(0, 5.960464477539063e-8); checkEval(String(d.getFloat16(0)), "5.960464477539063e-8");
});

testCase(10, function () {
var d = new DataView(new ArrayBuffer(8)); d.setFloat16(0, 1e-10); checkEval(String(d.getFloat16(0)), "0");
});

testCase(11, function () {
var d = new DataView(new ArrayBuffer(8)); d.setFloat16(0, 2049); checkEval(String(d.getFloat16(0)), "2048");
});

testCase(12, function () {
var d = new DataView(new ArrayBuffer(8)); d.setFloat16(0, 2051); checkEval(String(d.getFloat16(0)), "2052");
});

testCase(13, function () {
var d = new DataView(new ArrayBuffer(8)); d.setFloat16(0, 1.5, true); checkEval([d.getUint8(0), d.getUint8(1)].join(","), "0,62");
});

testCase(14, function () {
var d = new DataView(new ArrayBuffer(8)); d.setFloat16(0, 1.5); checkEval([d.getUint8(0), d.getUint8(1)].join(","), "62,0");
});

testCase(15, function () {
checkEval([DataView.prototype.getFloat16.length, DataView.prototype.setFloat16.length].join(","), "1,2");
});

testCase(16, function () {
checkEval(new Float16Array([1.5, 0.1]).join(","), "1.5,0.0999755859375");
});

testCase(17, function () {
checkEval(String(Float16Array.BYTES_PER_ELEMENT), "2");
});

testCase(18, function () {
checkEval(Object.prototype.toString.call(new Float16Array(1)), "[object Float16Array]");
});

testCase(19, function () {
var a = new Float16Array(1); a[0] = 1.337; checkEval(String(a[0]), "1.3369140625");
});

testCase(20, function () {
checkEval(String(Math.f16round(1.337)), "1.3369140625");
});

testCase(21, function () {
checkEval(String(Math.f16round(1.5)), "1.5");
});

testCase(22, function () {
checkEval(String(Math.f16round(NaN)), "NaN");
});

testCase(23, function () {
checkEval(String(Math.f16round.length), "1");
});

testCase(24, function () {
var a = new Float16Array(1); a[0] = 1.337; checkEval(String(a[0] === Math.f16round(1.337)), "true");
});

testCase(25, function () {
checkThrows("RangeError", function () {
new DataView(new ArrayBuffer(2)).getFloat16(1)
});
});

testCase(26, function () {
checkThrows("RangeError", function () {
new DataView(new ArrayBuffer(2)).setFloat16(1, 0)
});
});

testCase(27, function () {
checkThrows("RangeError", function () {
new DataView(new ArrayBuffer(2)).getFloat16(Infinity)
});
});

testCase(28, function () {
checkThrows("TypeError", function () {
DataView.prototype.getFloat16.call({}, 0)
});
});

;__ce.end(undefined);
