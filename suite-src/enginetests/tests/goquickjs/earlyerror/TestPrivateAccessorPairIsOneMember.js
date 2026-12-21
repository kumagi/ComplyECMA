/*---
description: go-quickjs TestPrivateAccessorPairIsOneMember
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { eval(\"class C { get #x() {} static set #x(v) {} }\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(1, function () {
checkEval((0, eval)("try { eval(\"class C { static get #x() {} set #x(v) {} }\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(2, function () {
checkEval((0, eval)("try { eval(\"class C { set #x(v) {} static get #x() {} }\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(3, function () {
checkEval((0, eval)("try { eval(\"class C { #x() {} get #x() {} }\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(4, function () {
checkEval((0, eval)("try { eval(\"class C { get #x() {} get #x() {} }\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(5, function () {
checkEval((0, eval)("try { eval(\"class C { #x = 1; #x() {} }\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(6, function () {
checkEval((0, eval)("try { eval(\"class C { get #x() { return 1 } set #x(v) {} }\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

testCase(7, function () {
checkEval((0, eval)("try { eval(\"class C { static get #x() { return 1 } static set #x(v) {} }\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

testCase(8, function () {
checkEval((0, eval)("try { eval(\"class C { set #x(v) {} get #x() { return 1 } }\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

testCase(9, function () {
checkEval((0, eval)("try { eval(\"class C { #x = 1; #y() {} }\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

;__ce.end(undefined);
