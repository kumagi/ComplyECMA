/*---
description: go-quickjs TestArrayBufferSliceSpecies
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var b = new ArrayBuffer(8)
		  new Uint8Array(b).set([1, 2, 3])
		  checkEval(Array.from(new Uint8Array(b.slice(0, 3))).join(), "1,2,3");
});

testCase(1, function () {
checkEval(String(new ArrayBuffer(8).slice(0).byteLength), "8");
});

testCase(2, function () {
class B extends ArrayBuffer {}
		  checkEval(String(new B(8).slice(0) instanceof B), "true");
});

testCase(3, function () {
checkEval((0, eval)("var b = new ArrayBuffer(8); b.constructor = null\n\t\t  try { b.slice(0) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(4, function () {
checkEval((0, eval)("var b = new ArrayBuffer(8); b.constructor = true\n\t\t  try { b.slice(0) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(5, function () {
checkEval((0, eval)("var b = new ArrayBuffer(8); b.constructor = {[Symbol.species]: {}}\n\t\t  try { b.slice(0) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(6, function () {
checkEval((0, eval)("var b = new ArrayBuffer(8); b.constructor = {[Symbol.species]: Object}\n\t\t  try { b.slice(0) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(7, function () {
checkEval((0, eval)("var b = new ArrayBuffer(8)\n\t\t  b.constructor = {[Symbol.species]: function () { return b }}\n\t\t  try { b.slice(0) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(8, function () {
checkEval((0, eval)("var b = new ArrayBuffer(8)\n\t\t  b.constructor = {[Symbol.species]: function () { return new ArrayBuffer(1) }}\n\t\t  try { b.slice(0) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(9, function () {
var b = new ArrayBuffer(8); b.constructor = undefined
		  checkEval(String(b.slice(0).byteLength), "8");
});

;__ce.end(undefined);
