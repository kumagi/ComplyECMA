/*---
description: go-quickjs TestGlobalDeclarationConflicts
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(eval("let zzz = 1; zzz"), "1");
});

testCase(1, function () {
checkEval(eval("const [a, b] = [1, 2]; a + b"), "3");
});

testCase(2, function () {
checkEval((function () { let undefined = 1; return undefined })(), "1");
});

testCase(3, function () {
checkEval(eval("let undefined; typeof undefined"), "undefined");
});

testCase(4, function () {
checkEval((0, eval)("Object.defineProperty(globalThis, \"d1\",\n\t\t    {configurable: false, value: 0, writable: true, enumerable: false})\n\t\t  try { eval(\"function d1() {}\"); \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(5, function () {
checkEval((0, eval)("Object.defineProperty(globalThis, \"d2\",\n\t\t    {configurable: false, value: 0, writable: false, enumerable: true})\n\t\t  try { eval(\"function d2() {}\"); \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(6, function () {
checkEval((0, eval)("Object.defineProperty(globalThis, \"a1\", {configurable: false, get() { return 1 }})\n\t\t  try { eval(\"function a1() {}\"); \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(7, function () {
Object.defineProperty(globalThis, "d3",
		    {configurable: false, value: 0, writable: true, enumerable: true})
		  eval("function d3() {}"); checkEval(typeof d3, "function");
});

testCase(8, function () {
checkEval((0, eval)("Object.preventExtensions(globalThis)\n\t\t  try { eval(\"function zz() {}\"); \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(9, function () {
checkEval((0, eval)("Object.preventExtensions(globalThis)\n\t\t  try { eval(\"var zz\"); \"no throw\" } catch (e) { e.constructor.name }"), "TypeError");
});

;__ce.end(undefined);
