/*---
description: go-quickjs TestTypedArrayDetachDuringUse
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = new Uint8Array(8); a.buffer.transfer();
		  checkEval([a.length, a.byteLength, a.byteOffset].join(","), "0,0,0");
});

testCase(1, function () {
var a = new Uint8Array(8); a.buffer.transfer(); checkEval(String(a[0]), "undefined");
});

testCase(2, function () {
var a = new Uint8Array(8); a.buffer.transfer(); checkEval(String(0 in a), "false");
});

testCase(3, function () {
function read(tracking) {
		    var b = new ArrayBuffer(10, {maxByteLength: 20})
		    var a = tracking ? new Uint16Array(b, 2) : new Uint16Array(b, 2, 4)
		    a.set([1, 2, 3, 4])
		    var seen = []
		    a.forEach(function (v, i) {
		      seen.push(String(v))
		      if (i === 0) b.resize(6)
		      if (i === 1) { b.resize(20); a[2] = 30 }
		      if (i === 2) b.transfer()
		    })
		    return seen.join()
		  }
		  checkEval(read(false) + "|" + read(true), "1,undefined,30,undefined|1,2,30,undefined");
});

testCase(4, function () {
checkEval((0, eval)("var a = new Uint8Array(8);\n\t\t  try { a.fill(1, {valueOf() { a.buffer.transfer(); return 0 }}) }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(5, function () {
checkEval((0, eval)("var a = new Uint8Array(8)\n\t\t  try { a.slice(0, {valueOf() { a.buffer.transfer(); return 8 }}) }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(6, function () {
var a = new Uint8Array(8)
		  checkEval(a.slice(0, {valueOf() { a.buffer.transfer(); return 0 }}).length + "", "0");
});

testCase(7, function () {
var a = new Uint8Array(4); var b = a.buffer; a.buffer.transfer()
		  checkEval(String(a.buffer === b), "true");
});

testCase(8, function () {
checkEval((0, eval)("var a = new Uint8Array(8);\n\t\t  try { a.copyWithin(0, 1, {valueOf() { a.buffer.transfer(); return 8 }}) }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(9, function () {
var a = new Uint8Array(8);
		  a.copyWithin(0, 8, {valueOf() { a.buffer.transfer(); return 8 }}); checkEval("ok", "ok");
});

testCase(10, function () {
checkEval((0, eval)("var a = new Uint8Array(8);\n\t\t  try { a.set(new Uint8Array(2), {valueOf() { a.buffer.transfer(); return 0 }}) }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(11, function () {
var a = new Uint8Array(8);
		  a[0] = {valueOf() { a.buffer.transfer(); return 1 }}; checkEval(String(a.length), "0");
});

testCase(12, function () {
var p = new Proxy(function () {}, {}); checkEval(String(p), "function () { [native code] }");
});

testCase(13, function () {
var p = new Proxy(() => 1, {}); checkEval(p.toString(), "function () { [native code] }");
});

;__ce.end(undefined);
