/*---
description: go-quickjs TestObjectPrototypeKeepsItsPrototype
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { Object.setPrototypeOf(Object.prototype, {}) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(1, function () {
checkEval((0, eval)("try { Object.setPrototypeOf(Object.prototype, Object.create(null)) }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(2, function () {
checkEval(String(Reflect.setPrototypeOf(Object.prototype, Object.create(null))), "false");
});

testCase(3, function () {
checkEval((0, eval)("try { Object.prototype.__proto__ = {} } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(4, function () {
checkEval(String(Reflect.setPrototypeOf(Object.prototype, null)), "true");
});

testCase(5, function () {
Object.setPrototypeOf(Object.prototype, null); checkEval(String(Object.getPrototypeOf({})), "[object Object]");
});

testCase(6, function () {
var o = {}; Object.setPrototypeOf(o, Array.prototype)
		  checkEval(String(Object.getPrototypeOf(o) === Array.prototype), "true");
});

;__ce.end(undefined);
