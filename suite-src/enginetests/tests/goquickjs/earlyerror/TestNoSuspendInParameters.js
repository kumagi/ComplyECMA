/*---
description: go-quickjs TestNoSuspendInParameters
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { eval(\"function* g(a = yield 1) {}\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(1, function () {
checkEval((0, eval)("try { eval(\"function* g(a = yield) {}\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(2, function () {
checkEval((0, eval)("try { eval(\"async function f(a = await 1) {}\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(3, function () {
checkEval((0, eval)("try { eval(\"async function* g(a = yield 1) {}\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(4, function () {
checkEval((0, eval)("try { eval(\"async function* g(a = await 1) {}\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(5, function () {
checkEval((0, eval)("try { eval(\"class C { *m(a = yield 1) {} }\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(6, function () {
checkEval((0, eval)("try { eval(\"class C { async m(a = await 1) {} }\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(7, function () {
checkEval((0, eval)("try { eval(\"var o = {*m(a = yield 1) {}}\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(8, function () {
checkEval((0, eval)("try { eval(\"function* g(a = function* () { yield 1 }) {}\"); \"ok\" }\n\t\t              catch (e) { e.constructor.name + \": \" + e.message }"), "ok");
});

testCase(9, function () {
checkEval((0, eval)("try { eval(\"async function f(a = async () =\\u003e await 1) {}\"); \"ok\" }\n\t\t              catch (e) { e.constructor.name + \": \" + e.message }"), "ok");
});

testCase(10, function () {
checkEval((0, eval)("try { eval(\"async function f(a = async function () { await 1 }) {}\"); \"ok\" }\n\t\t              catch (e) { e.constructor.name + \": \" + e.message }"), "ok");
});

testCase(11, function () {
checkEval((0, eval)("try { eval(\"function* g(a = 1) { yield a }\"); \"ok\" }\n\t\t              catch (e) { e.constructor.name + \": \" + e.message }"), "ok");
});

testCase(12, function () {
checkEval((0, eval)("try { eval(\"async function f(a = 1) { await a }\"); \"ok\" }\n\t\t              catch (e) { e.constructor.name + \": \" + e.message }"), "ok");
});

;__ce.end(undefined);
