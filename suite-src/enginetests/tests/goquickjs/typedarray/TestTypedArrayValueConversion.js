/*---
description: go-quickjs TestTypedArrayValueConversion
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var n = 1, t = new Float64Array(2);
		  t.fill({valueOf: function () { return n++ }});
		  checkEval(t.join(",") + "|" + n, "1,1|2");
});

testCase(1, function () {
var n = 1n, t = new BigInt64Array(2);
		  t.fill({valueOf: function () { var v = n; n += 1n; return v }});
		  checkEval(t.join(",") + "|" + n, "1,1|2");
});

testCase(2, function () {
var n = 1n; n++; checkEval(String(n), "2");
});

testCase(3, function () {
var n = 1n; checkEval(String(n++) + "," + String(n), "1,2");
});

testCase(4, function () {
var n = 5n; checkEval(String(--n), "4");
});

testCase(5, function () {
var o = {v: 1n}; o.v++; checkEval(String(o.v), "2");
});

testCase(6, function () {
var a = [1n]; a[0]++; checkEval(String(a[0]), "2");
});

testCase(7, function () {
var x = "1"; x++; checkEval(String(x), "2");
});

testCase(8, function () {
class T extends Uint8Array {}
		  var t = T.from([1, 2]); checkEval([t instanceof T, t.join(",")].join("|"), "true|1,2");
});

testCase(9, function () {
class T extends Uint8Array {}
		  var t = T.of(3, 4); checkEval([t instanceof T, t.join(",")].join("|"), "true|3,4");
});

testCase(10, function () {
checkEval(BigInt64Array.from([1n, 2n]).join(","), "1,2");
});

testCase(11, function () {
checkEval((0, eval)("var b = new ArrayBuffer(8);\n\t\t  try { new Uint8Array(b, {valueOf: function () {\n\t\t    if (typeof structuredClone === \"undefined\") { b.transfer() } return 0\n\t\t  }}) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(12, function () {
checkEval((0, eval)("try { new Uint32Array(new ArrayBuffer(8), 3) } catch (e) { e.constructor.name }"), "RangeError");
});

;__ce.end(undefined);
