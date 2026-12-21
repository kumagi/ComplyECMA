/*---
description: go-quickjs TestIdentifierExclusions
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { eval('var aⸯ = 1'); \"no throw\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(1, function () {
checkEval((0, eval)("try { eval('var ⸯ = 1'); \"no throw\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(2, function () {
checkEval((0, eval)("try { eval(\"var \\\\u2e2f = 1\"); \"no throw\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(3, function () {
var café = 1; checkEval(String(café), "1");
});

testCase(4, function () {
var αβ = 2; checkEval(String(αβ), "2");
});

;__ce.end(undefined);
