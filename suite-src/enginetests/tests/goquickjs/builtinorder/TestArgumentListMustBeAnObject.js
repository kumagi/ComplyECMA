/*---
description: go-quickjs TestArgumentListMustBeAnObject
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { (function () {}).apply(null, \"1,2\") } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(1, function () {
checkEval((0, eval)("try { (function () {}).apply(null, 1) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(2, function () {
checkEval((0, eval)("try { (function () {}).apply(null, Symbol()) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(3, function () {
function f() { return arguments.length } checkEval([f.apply(null), f.apply(null, null)].join(","), "0,0");
});

testCase(4, function () {
checkEval((0, eval)("try { Reflect.apply(function () {}, null, null) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(5, function () {
checkEval((0, eval)("try { Reflect.apply(function () {}) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(6, function () {
checkEval((0, eval)("try { Reflect.construct(function () {}) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(7, function () {
function f() { return arguments.length }
		  checkEval([Reflect.apply(f, null, []), Reflect.apply(f, null, {length: 2})].join(","), "0,2");
});

;__ce.end(undefined);
