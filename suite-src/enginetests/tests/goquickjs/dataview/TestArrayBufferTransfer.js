/*---
description: go-quickjs TestArrayBufferTransfer
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var b = new ArrayBuffer(8); var c = b.transfer();
		  checkEval([b.detached, c.detached, c.byteLength].join(","), "true,false,8");
});

testCase(1, function () {
var b = new ArrayBuffer(4); new Uint8Array(b)[0] = 7;
		  checkEval(String(new Uint8Array(b.transfer())[0]), "7");
});

testCase(2, function () {
checkEval(String(new ArrayBuffer(4).transfer(8).byteLength), "8");
});

testCase(3, function () {
checkEval(String(new ArrayBuffer(8).transfer(2).byteLength), "2");
});

testCase(4, function () {
var b = new ArrayBuffer(4); new Uint8Array(b)[3] = 9;
		  checkEval(String(new Uint8Array(b.transfer(2)).length), "2");
});

testCase(5, function () {
checkEval(String(new ArrayBuffer(1).detached), "false");
});

testCase(6, function () {
checkEval(typeof ArrayBuffer.prototype.transferToFixedLength, "function");
});

testCase(7, function () {
var b = new ArrayBuffer(4); var v = new Uint8Array(b); b.transfer();
		  checkEval(String(v[0]), "undefined");
});

testCase(8, function () {
checkThrows("TypeError", function () {
var b = new ArrayBuffer(4); b.transfer(); b.transfer();
});
});

;__ce.end(undefined);
