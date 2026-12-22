/*---
description: go-quickjs TestStrictBodyConstrainsTheFunctionName
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(evalText("try { eval(\"function eval() { \\\"use strict\\\" }\"); \"ok\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(1, function () {
checkEval(evalText("try { eval(\"function arguments() { \\\"use strict\\\" }\"); \"ok\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(2, function () {
checkEval(evalText("try { eval(\"(function eval() { \\\"use strict\\\" })\"); \"ok\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(3, function () {
checkEval(evalText("try { eval(\"(function package() { \\\"use strict\\\" })\"); \"ok\" } catch (e) { e.constructor.name }"), "SyntaxError");
});

;__ce.end(undefined);
