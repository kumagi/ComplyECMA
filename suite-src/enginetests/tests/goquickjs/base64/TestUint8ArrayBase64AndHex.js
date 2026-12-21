/*---
description: go-quickjs TestUint8ArrayBase64AndHex
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(new Uint8Array([72,101,108,108,111]).toBase64(), "SGVsbG8=");
});

testCase(1, function () {
checkEval(new Uint8Array([72,101,108,108,111]).toHex(), "48656c6c6f");
});

testCase(2, function () {
checkEval(Array.from(Uint8Array.fromBase64("SGVsbG8=")).join(","), "72,101,108,108,111");
});

testCase(3, function () {
checkEval(Array.from(Uint8Array.fromHex("48656c6c6f")).join(","), "72,101,108,108,111");
});

testCase(4, function () {
checkEval(new Uint8Array(0).toBase64() + "|" + new Uint8Array(0).toHex(), "|");
});

testCase(5, function () {
checkEval(String(Uint8Array.fromBase64("").length), "0");
});

testCase(6, function () {
checkEval(new Uint8Array([251,255]).toBase64(), "+/8=");
});

testCase(7, function () {
checkEval(new Uint8Array([251,255]).toBase64({alphabet: "base64url"}), "-_8=");
});

testCase(8, function () {
checkEval(Array.from(Uint8Array.fromBase64("-_8", {alphabet: "base64url"})).join(","), "251,255");
});

testCase(9, function () {
checkEval(new Uint8Array([1]).toBase64(), "AQ==");
});

testCase(10, function () {
checkEval(new Uint8Array([1]).toBase64({omitPadding: true}), "AQ");
});

testCase(11, function () {
checkEval(Array.from(Uint8Array.fromBase64("SGVs bG8=")).join(","), "72,101,108,108,111");
});

testCase(12, function () {
checkEval(Array.from(Uint8Array.fromBase64("SGVsbG8")).join(","), "72,101,108,108,111");
});

testCase(13, function () {
checkEval(Array.from(Uint8Array.fromBase64("AQ==", {lastChunkHandling: "strict"})).join(","), "1");
});

testCase(14, function () {
checkEval(Array.from(Uint8Array.fromBase64("AAE=", {lastChunkHandling: "strict"})).join(","), "0,1");
});

testCase(15, function () {
checkEval(Array.from(Uint8Array.fromBase64("AR==")).join(","), "1");
});

testCase(16, function () {
var a = new Uint8Array(3);
		  checkEval(JSON.stringify(a.setFromBase64("SGVsbG8=")) + "|" + Array.from(a).join(","), "{\"read\":4,\"written\":3}|72,101,108");
});

testCase(17, function () {
checkEval(JSON.stringify(new Uint8Array(10).setFromBase64("SGVsbG8=")), "{\"read\":8,\"written\":5}");
});

testCase(18, function () {
var a = new Uint8Array(5);
		  checkEval(JSON.stringify(a.setFromHex("48656c6c6f")) + "|" + Array.from(a).join(","), "{\"read\":10,\"written\":5}|72,101,108,108,111");
});

testCase(19, function () {
checkEval(JSON.stringify(new Uint8Array(10).setFromBase64("SGVsbG8",
		    {lastChunkHandling: "stop-before-partial"})), "{\"read\":4,\"written\":3}");
});

;__ce.end(undefined);
