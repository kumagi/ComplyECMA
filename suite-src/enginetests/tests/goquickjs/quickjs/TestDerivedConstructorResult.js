/*---
description: go-quickjs TestDerivedConstructorResult
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class C extends class {} {
		    constructor() { try { throw null } catch (e) { return } finally { super() } }
		  }
		  checkEval(typeof new C(), "object");
});

testCase(1, function () {
class C extends class {} { constructor() { super() } } checkEval(typeof new C(), "object");
});

testCase(2, function () {
class C extends class {} { constructor() { super(); return {x: 1} } }
		  checkEval(String(new C().x), "1");
});

testCase(3, function () {
class C extends class {} { constructor() { return {x: 2} } }
		  checkEval(String(new C().x), "2");
});

testCase(4, function () {
checkEval((0, eval)("class C extends class {} { constructor() { return } }\n\t\t  try { new C() } catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(5, function () {
checkEval((0, eval)("class C extends class {} { constructor() {} }\n\t\t  try { new C() } catch (e) { e.constructor.name }"), "ReferenceError");
});

testCase(6, function () {
checkEval((0, eval)("class C extends class {} { constructor() { super(); return 1 } }\n\t\t  try { new C() } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(7, function () {
class C extends class {} {
		    constructor() { var f = () => 1; super(); this.v = f() }
		  }
		  checkEval(String(new C().v), "1");
});

;__ce.end(undefined);
