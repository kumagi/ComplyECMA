/*---
description: go-quickjs TestRealmDerivedConstructorWithoutSuper
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkEval((0, eval)("var caught = false; class B extends Object { constructor() { try { return } catch (e) { caught = true } } }\ntry { new B() } catch (e) { e.constructor.name + \",\" + caught }"), "ReferenceError,false");
});

testCase(2, function () {
class D extends Object { constructor() { super(); } } checkEval(new D() instanceof D, "true");
});

;__ce.end(undefined);
