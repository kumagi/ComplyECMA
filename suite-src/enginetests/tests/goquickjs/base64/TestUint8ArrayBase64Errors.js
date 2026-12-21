/*---
description: go-quickjs TestUint8ArrayBase64Errors
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "Uint8Array.fromBase64(\"!!!\")");
});

testCase(1, function () {
checkThrows("SyntaxError", "Uint8Array.fromBase64(\"A\")");
});

testCase(2, function () {
checkThrows("SyntaxError", "Uint8Array.fromBase64(\"A===\")");
});

testCase(3, function () {
checkThrows("SyntaxError", "Uint8Array.fromBase64(\"AA=A\")");
});

testCase(4, function () {
checkThrows("SyntaxError", "Uint8Array.fromBase64(\"SGVsbG8\", {lastChunkHandling: \"strict\"})");
});

testCase(5, function () {
checkThrows("SyntaxError", "Uint8Array.fromBase64(\"AR==\", {lastChunkHandling: \"strict\"})");
});

testCase(6, function () {
checkThrows("SyntaxError", "Uint8Array.fromBase64(\"AAF=\", {lastChunkHandling: \"strict\"})");
});

testCase(7, function () {
checkThrows("SyntaxError", "Uint8Array.fromHex(\"4\")");
});

testCase(8, function () {
checkThrows("SyntaxError", "Uint8Array.fromHex(\"zz\")");
});

testCase(9, function () {
checkThrows("TypeError", function () {
Uint8Array.fromBase64(1)
});
});

testCase(10, function () {
checkThrows("TypeError", function () {
Uint8Array.fromHex(null)
});
});

testCase(11, function () {
checkThrows("TypeError", function () {
new Uint16Array(2).toBase64()
});
});

testCase(12, function () {
checkThrows("TypeError", function () {
Uint8Array.fromBase64("AA", {alphabet: "x"})
});
});

testCase(13, function () {
checkThrows("TypeError", function () {
Uint8Array.fromBase64("AA", {lastChunkHandling: "x"})
});
});

;__ce.end(undefined);
