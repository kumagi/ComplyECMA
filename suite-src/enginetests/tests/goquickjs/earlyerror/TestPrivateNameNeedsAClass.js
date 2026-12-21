/*---
description: go-quickjs TestPrivateNameNeedsAClass
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { eval(\"var o = {#m() {}}\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(1, function () {
checkEval((0, eval)("try { eval(\"var o = {* #m() {}}\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(2, function () {
checkEval((0, eval)("try { eval(\"var o = {async #m() {}}\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(3, function () {
checkEval((0, eval)("try { eval(\"var o = {get #m() {}}\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(4, function () {
checkEval((0, eval)("try { eval(\"var o = {set #m(v) {}}\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(5, function () {
checkEval((0, eval)("try { eval(\"var o = {#m: 1}\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(6, function () {
checkEval((0, eval)("try { eval(\"class C { m() { var o = {#x() {}} } }\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(7, function () {
checkEval((0, eval)("try { eval(\"function f() { this.#x }\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(8, function () {
checkEval((0, eval)("try { eval(\"class C { #m() {} n() { return this.#m } }\"); \"ok\" }\n\t\t              catch (e) { e.constructor.name + \": \" + e.message }"), "ok");
});

testCase(9, function () {
checkEval((0, eval)("try { eval(\"class C { * #m() {} }\"); \"ok\" }\n\t\t              catch (e) { e.constructor.name + \": \" + e.message }"), "ok");
});

testCase(10, function () {
checkEval((0, eval)("try { eval(\"class C { get #m() { return 1 } set #m(v) {} }\"); \"ok\" }\n\t\t              catch (e) { e.constructor.name + \": \" + e.message }"), "ok");
});

testCase(11, function () {
checkEval((0, eval)("try { eval(\"class C { #x = 1; static read(o) { return o.#x } }\"); \"ok\" }\n\t\t              catch (e) { e.constructor.name + \": \" + e.message }"), "ok");
});

testCase(12, function () {
checkEval((0, eval)("try { eval(\"var o = {m() {}}\"); \"ok\" }\n\t\t              catch (e) { e.constructor.name + \": \" + e.message }"), "ok");
});

;__ce.end(undefined);
