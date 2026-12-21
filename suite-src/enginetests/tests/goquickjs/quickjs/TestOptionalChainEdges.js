/*---
description: go-quickjs TestOptionalChainEdges
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class B { m() { return 1 } }
		  class C extends B { go() { return super.m?.() } }
		  checkEval(String(new C().go()), "1");
});

testCase(1, function () {
class B {}
		  class C extends B { go() { return super.m?.() } }
		  checkEval(String(new C().go()), "undefined");
});

testCase(2, function () {
class B { m() { return 3 } }
		  class C extends B { go() { return super["m"]?.() } }
		  checkEval(String(new C().go()), "3");
});

testCase(3, function () {
class B { m() { return 2 } }
		  class C extends B { go() { return super.m?.x } }
		  checkEval(String(new C().go()), "undefined");
});

testCase(4, function () {
class B { get p() { return {q: 4} } }
		  class C extends B { go() { return super.p?.q } }
		  checkEval(String(new C().go()), "4");
});

testCase(5, function () {
checkEval((0, eval)("try { eval('a?.b`x`') } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(6, function () {
checkEval((0, eval)("try { eval('a?.b.c`x`') } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(7, function () {
checkEval((0, eval)("try { eval('a?.b()`x`') } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(8, function () {
checkEval((0, eval)("try { eval('null?.`x`') } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(9, function () {
function t(s) { return s[0] } checkEval(t`x`, "x");
});

;__ce.end(undefined);
