/*---
description: go-quickjs TestPrivateInGrammar
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { String(eval(\"class C { #f; static t(o) { return #f in o } }; String(C.t(new C()))\")) } catch (e) { e.constructor.name }"), "true");
});

testCase(1, function () {
checkEval((0, eval)("try { String(eval(\"class C { #f; static t(o) { return #f in o } }; String(C.t({}))\")) } catch (e) { e.constructor.name }"), "false");
});

testCase(2, function () {
checkEval((0, eval)("try { String(eval(\"class C { #f; static t(o) { return #f in o === true } }; String(C.t(new C()))\")) } catch (e) { e.constructor.name }"), "true");
});

testCase(3, function () {
checkEval((0, eval)("try { String(eval(\"class C { #f; static t(o) { return #f in o ? 1 : 2 } }; String(C.t(new C()))\")) } catch (e) { e.constructor.name }"), "1");
});

testCase(4, function () {
checkEval((0, eval)("try { String(eval(\"class C { #f; static t(o) { return (#f in o) } }; String(C.t(new C()))\")) } catch (e) { e.constructor.name }"), "true");
});

testCase(5, function () {
checkEval((0, eval)("try { String(eval(\"class C { #f; static t() { try { return #f in {} \\u003c\\u003c 0 }\\n\\t\\t    catch (e) { return e.constructor.name } } }; C.t()\")) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(6, function () {
checkEval((0, eval)("try { String(eval(\"class C { #f; static t(o) { return #f in #f in o } }\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(7, function () {
checkEval((0, eval)("try { String(eval(\"class C { #f; static t(o) { return 1 + #f in o } }\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(8, function () {
checkEval((0, eval)("try { String(eval(\"class C { #f; static t(o) { return typeof #f in o } }\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(9, function () {
checkEval((0, eval)("try { String(eval(\"class C { #f; static t(o) { return 1 \\u003c #f in o } }\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(10, function () {
checkEval((0, eval)("try { String(eval(\"class C { #f; static t(o) { return #f in () =\\u003e {} } }\")) } catch (e) { e.constructor.name }"), "SyntaxError");
});

;__ce.end(undefined);
