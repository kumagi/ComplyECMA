/*---
description: go-quickjs TestDerivedConstructorReturn
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class B {} class D extends B { constructor() { super(); return {tag: 1} } }
		  checkEval(String(new D().tag), "1");
});

testCase(1, function () {
class B {} class D extends B { constructor() { super(); return undefined } }
		  checkEval(String(new D() instanceof D), "true");
});

testCase(2, function () {
class B {} class D extends B { constructor() { super(); return } }
		  checkEval(String(new D() instanceof D), "true");
});

testCase(3, function () {
class B {} class D extends B { constructor() { return {tag: 2} } }
		  checkEval(String(new D().tag), "2");
});

testCase(4, function () {
class D { constructor() { return 1 } } checkEval(String(new D() instanceof D), "true");
});

testCase(5, function () {
class B { constructor() { return 1 } } class D extends B {}
		  checkEval(String(new D() instanceof D), "true");
});

testCase(6, function () {
class D extends Array { constructor() { super(1, 2) } } checkEval(new D().join(","), "1,2");
});

testCase(7, function () {
checkThrows("TypeError", function () {
class B {} class D extends B { constructor() { super(); return 1 } } new D()
});
});

testCase(8, function () {
checkThrows("TypeError", function () {
class B {} class D extends B { constructor() { super(); return null } } new D()
});
});

testCase(9, function () {
checkThrows("TypeError", function () {
class B {} class D extends B { constructor() { super(); return "s" } } new D()
});
});

testCase(10, function () {
checkThrows("TypeError", function () {
class B {} class D extends B { constructor() { return 1 } } new D()
});
});

testCase(11, function () {
checkThrows("TypeError", function () {
class B {} class D extends B { constructor() { try { return 1 } finally {} } } new D()
});
});

;__ce.end(undefined);
