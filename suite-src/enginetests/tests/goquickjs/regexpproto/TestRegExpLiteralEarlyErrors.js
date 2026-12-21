/*---
description: go-quickjs TestRegExpLiteralEarlyErrors
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { eval(\"/a/\\\\u0067\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(1, function () {
checkEval((0, eval)("try { eval(\"/a/\\\\u0069\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(2, function () {
checkEval((0, eval)("try { eval(\"/(?\\u003c=a)?/\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(3, function () {
checkEval((0, eval)("try { eval(\"/(?\\u003c!a)*/\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(4, function () {
checkEval((0, eval)("try { eval(\"/(?\\u003c=a){2}/\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(5, function () {
checkEval(/a/gimsuy.flags, "gimsuy");
});

testCase(6, function () {
checkEval(String(/(?=a)?b/.test("b")), "true");
});

testCase(7, function () {
checkEval(String(/(?<=a)b/.test("ab")), "true");
});

testCase(8, function () {
checkEval(String(/(?<!a)b/.test("cb")), "true");
});

;__ce.end(undefined);
