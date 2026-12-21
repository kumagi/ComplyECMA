/*---
description: go-quickjs TestMethodPrefixesAndFunctionNames
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { eval(\"({async async})\"); \"no error\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(1, function () {
checkEval((0, eval)("try { eval(\"({* foo})\"); \"no error\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(2, function () {
checkEval((0, eval)("try { eval(\"({async foo: 1})\"); \"no error\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(3, function () {
checkEval((0, eval)("try { eval(\"({* foo: 1})\"); \"no error\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(4, function () {
checkEval((0, eval)("try { eval(\"class C { static { function await() {} } }\"); \"no error\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(5, function () {
checkEval((0, eval)("try { eval(\"class C { static { var await = 1 } }\"); \"no error\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(6, function () {
checkEval((0, eval)("try { eval(\"({async foo() {}})\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

testCase(7, function () {
checkEval((0, eval)("try { eval(\"({*foo() {}})\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

testCase(8, function () {
checkEval((0, eval)("try { eval(\"({async: 1})\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

testCase(9, function () {
checkEval((0, eval)("try { eval(\"({get: 1, set: 2})\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

testCase(10, function () {
checkEval((0, eval)("try { eval(\"class C { static { (function await(await) {}) } }\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

testCase(11, function () {
checkEval((0, eval)("try { eval(\"class C { static { (function* await(await) {}) } }\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

testCase(12, function () {
checkEval((0, eval)("try { eval(\"class C { x = function await() {} }\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");
});

;__ce.end(undefined);
