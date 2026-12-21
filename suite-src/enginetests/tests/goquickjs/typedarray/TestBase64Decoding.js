/*---
description: go-quickjs TestBase64Decoding
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Array.from(Uint8Array.fromBase64("ZXhhZg==")).join(), "101,120,97,102");
});

testCase(1, function () {
checkEval(Array.from(Uint8Array.fromBase64("ZXhhZg")).join(), "101,120,97,102");
});

testCase(2, function () {
checkEval(Array.from(Uint8Array.fromBase64("ZXhhZg",
		    {lastChunkHandling: "stop-before-partial"})).join(), "101,120,97");
});

testCase(3, function () {
checkEval((0, eval)("try { Uint8Array.fromBase64(\"ZXhhZg\", {lastChunkHandling: \"strict\"}) }\n\t\t  catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(4, function () {
checkEval((0, eval)("try { Uint8Array.fromBase64(\"ZXhhZg=\") } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(5, function () {
checkEval((0, eval)("try { Uint8Array.fromBase64(\"ZXhhZg===\") } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(6, function () {
checkEval((0, eval)("try { Uint8Array.fromBase64(\"ZXhhZg===\", {lastChunkHandling: \"stop-before-partial\"}) }\n\t\t  catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(7, function () {
checkEval(Array.from(Uint8Array.fromBase64("ZXhhZg=",
		    {lastChunkHandling: "stop-before-partial"})).join(), "101,120,97");
});

testCase(8, function () {
checkEval((0, eval)("try { Uint8Array.fromBase64(\"A\") } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(9, function () {
checkEval(Array.from(Uint8Array.fromBase64("A",
		    {lastChunkHandling: "stop-before-partial"})).length + "", "0");
});

testCase(10, function () {
checkEval((0, eval)("try { Uint8Array.fromBase64(\"Zg==\", {alphabet: Object(\"base64\")}) }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(11, function () {
checkEval((0, eval)("try { Uint8Array.fromBase64(\"Zg==\", {lastChunkHandling: Object(\"loose\")}) }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(12, function () {
checkEval(Array.from(Uint8Array.fromBase64("x-_y", {alphabet: "base64url"})).join(), "199,239,242");
});

testCase(13, function () {
var a = new Uint8Array(5).fill(255)
		  try { a.setFromBase64("MjYyZm.9v") } catch (e) {}
		  checkEval(Array.from(a).join(), "50,54,50,255,255");
});

testCase(14, function () {
var a = new Uint8Array(5).fill(255)
		  try { a.setFromHex("aa a") } catch (e) {}
		  checkEval(Array.from(a).join(), "170,255,255,255,255");
});

testCase(15, function () {
var a = new Uint8Array(5).fill(255)
		  try { a.setFromHex("aaa") } catch (e) {}
		  checkEval(Array.from(a).join(), "255,255,255,255,255");
});

testCase(16, function () {
var a = new Uint8Array(0)
		  checkEval(a.setFromBase64("aaaa#").read + "," + a.setFromBase64("#").read, "0,0");
});

testCase(17, function () {
checkEval((0, eval)("var a = new Uint8Array(2)\n\t\t  var calls = 0\n\t\t  var opts = {get alphabet() { calls++; a.buffer.transfer(); return \"base64\" }}\n\t\t  try { a.toBase64(opts) } catch (e) { e.constructor.name + \",\" + calls }"), "TypeError,1");
});

testCase(18, function () {
checkEval((0, eval)("var a = new Uint8Array(2)\n\t\t  a.buffer.transfer()\n\t\t  var calls = 0\n\t\t  var opts = {get alphabet() { calls++; return \"base64\" }}\n\t\t  try { a.toBase64(opts) } catch (e) { e.constructor.name + \",\" + calls }"), "TypeError,1");
});

;__ce.end(undefined);
