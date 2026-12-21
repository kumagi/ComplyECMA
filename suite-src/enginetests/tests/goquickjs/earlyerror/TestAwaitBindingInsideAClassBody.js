/*---
description: go-quickjs TestAwaitBindingInsideAClassBody
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class C { static { (() => { try {} catch (await) {} }) } }; checkEval("ok", "ok");
});

testCase(1, function () {
class C { static { (function (await) {}) } }; checkEval("ok", "ok");
});

testCase(2, function () {
class C { static { (() => { var await = 1; return await }) } }; checkEval("ok", "ok");
});

testCase(3, function () {
class C { x = () => { let await = 1; return await } }; checkEval(String(new C().x()), "1");
});

testCase(4, function () {
checkEval((0, eval)("try { eval(\"class C { static { var await = 1 } }\"); \"no error\" }\n\t\t\t catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(5, function () {
checkEval((0, eval)("try { eval(\"class C { static { try {} catch (await) {} } }\"); \"no error\" }\n\t\t\t catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(6, function () {
checkEval((0, eval)("try { eval(\"class C { static { await: 1 } }\"); \"no error\" }\n\t\t\t catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(7, function () {
checkEval((0, eval)("try { eval(\"class C { static { await } }\"); \"no error\" }\n\t\t\t catch (e) { e.constructor.name }"), "SyntaxError");
});

;__ce.end(undefined);
