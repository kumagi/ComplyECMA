/*---
description: go-quickjs TestDataViewCheckOrder
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("var b = new ArrayBuffer(8), d = new DataView(b); b.transfer();\n\t\t  try { d.getInt16(Infinity) } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(1, function () {
checkEval((0, eval)("var b = new ArrayBuffer(8), d = new DataView(b); b.transfer();\n\t\t  try { d.getInt16(-1) } catch (e) { e.constructor.name }"), "RangeError");
});

testCase(2, function () {
checkEval((0, eval)("var b = new ArrayBuffer(8), d = new DataView(b); b.transfer();\n\t\t  try { d.getInt16(0) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(3, function () {
checkEval((0, eval)("var b = new ArrayBuffer(8), d = new DataView(b);\n\t\t  try { d.getInt16({valueOf: function () { b.transfer(); return 0 }}) }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(5, function () {
var d = new DataView(new ArrayBuffer(8)); d.setUint8(0, 5); checkEval(String(d.getUint8(0)), "5");
});

;__ce.end(undefined);
