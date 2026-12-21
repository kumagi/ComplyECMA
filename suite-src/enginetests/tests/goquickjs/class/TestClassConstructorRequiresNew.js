/*---
description: go-quickjs TestClassConstructorRequiresNew
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("class C {} try { C() } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(1, function () {
checkEval((0, eval)("class C extends Object {} try { C() } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(2, function () {
checkEval((0, eval)("class C {} try { C.call({}) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(3, function () {
checkEval((0, eval)("class C {} try { [1].map(C) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(4, function () {
checkEval((0, eval)("class C {} try { Reflect.apply(C, null, []) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(5, function () {
checkEval((0, eval)("class C {} try { new (C.bind(null))() instanceof C } catch (e) { e.constructor.name }"), "true");
});

testCase(6, function () {
checkEval((0, eval)("class C {} try { C.bind(null)() } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(7, function () {
var o = {m() { return 1 }}; checkEval(String(o.m()), "1");
});

testCase(8, function () {
function f() { return 1 } checkEval(String(f()), "1");
});

testCase(9, function () {
class C { static m() { return 1 } } checkEval(String(C.m()), "1");
});

testCase(10, function () {
class C { constructor() { this.x = 1 } } checkEval(String(new C().x), "1");
});

;__ce.end(undefined);
