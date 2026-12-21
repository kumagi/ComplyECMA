/*---
description: go-quickjs TestDataView
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var d = new DataView(new ArrayBuffer(8));
		  d.setInt32(0, 0x12345678);
		  checkEval([d.getInt32(0), d.getUint8(0), d.getUint8(3)].join(","), "305419896,18,120");
});

testCase(1, function () {
var d = new DataView(new ArrayBuffer(8));
		  d.setInt32(0, 0x12345678, true);
		  checkEval([d.getUint8(0), d.getInt32(0, true)].join(","), "120,305419896");
});

testCase(2, function () {
var d = new DataView(new ArrayBuffer(8)); d.setFloat64(0, 1.5); checkEval(String(d.getFloat64(0)), "1.5");
});

testCase(3, function () {
var d = new DataView(new ArrayBuffer(8)); d.setFloat32(0, 1.5, true); checkEval(String(d.getFloat32(0, true)), "1.5");
});

testCase(4, function () {
var d = new DataView(new ArrayBuffer(8)); d.setFloat64(0, NaN); checkEval(String(d.getFloat64(0)), "NaN");
});

testCase(5, function () {
var d = new DataView(new ArrayBuffer(8)); d.setInt16(0, -2);
		  checkEval([d.getInt16(0), d.getUint16(0)].join(","), "-2,65534");
});

testCase(6, function () {
var d = new DataView(new ArrayBuffer(8)); d.setUint8(0, 255); checkEval(String(d.getInt8(0)), "-1");
});

testCase(7, function () {
var d = new DataView(new ArrayBuffer(8)); d.setUint32(0, -1); checkEval(String(d.getUint32(0)), "4294967295");
});

testCase(8, function () {
var d = new DataView(new ArrayBuffer(8)); d.setBigInt64(0, -1n); checkEval(String(d.getBigInt64(0)), "-1");
});

testCase(9, function () {
var d = new DataView(new ArrayBuffer(8)); d.setBigInt64(0, -1n); checkEval(String(d.getBigUint64(0)), "18446744073709551615");
});

testCase(10, function () {
var d = new DataView(new ArrayBuffer(8));
		  d.setBigInt64(0, -9223372036854775808n); checkEval(String(d.getBigInt64(0)), "-9223372036854775808");
});

testCase(11, function () {
var d = new DataView(new ArrayBuffer(16), 4, 8);
		  checkEval([d.byteOffset, d.byteLength, d.buffer.byteLength].join(","), "4,8,16");
});

testCase(12, function () {
var d = new DataView(new ArrayBuffer(16), 4); checkEval(String(d.byteLength), "12");
});

testCase(13, function () {
checkEval(Object.prototype.toString.call(new DataView(new ArrayBuffer(1))), "[object DataView]");
});

testCase(14, function () {
checkEval(String(ArrayBuffer.isView(new DataView(new ArrayBuffer(1)))), "true");
});

testCase(15, function () {
checkEval([DataView.prototype.getInt8.length, DataView.prototype.getInt32.length,
		   DataView.prototype.setInt8.length, DataView.prototype.setInt32.length].join(","), "1,1,2,2");
});

testCase(16, function () {
var b = new ArrayBuffer(4); var d = new DataView(b); var a = new Uint8Array(b);
		  d.setUint32(0, 0x01020304); checkEval(Array.from(a).join(","), "1,2,3,4");
});

;__ce.end(undefined);
