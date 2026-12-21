/*---
description: go-quickjs TestLegacySyntaxUnderStrict
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { eval(\"0_0\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(1, function () {
checkEval((0, eval)("try { eval(\"0_1\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(2, function () {
checkEval((0, eval)("try { eval(\"0_7\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(3, function () {
checkEval((0, eval)("try { eval(\"0_8\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(4, function () {
checkEval((0, eval)("try { eval(\"0_9\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(5, function () {
checkEval((0, eval)("try { eval(\"0_0n\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(6, function () {
checkEval((0, eval)("try { eval(\"1_000\"); \"ok\" }\n\t\t              catch (e) { e.constructor.name }"), "ok");
});

testCase(7, function () {
checkEval((0, eval)("try { eval(\"0.5_1\"); \"ok\" }\n\t\t              catch (e) { e.constructor.name }"), "ok");
});

testCase(8, function () {
checkEval((0, eval)("try { eval(\"0x1_0\"); \"ok\" }\n\t\t              catch (e) { e.constructor.name }"), "ok");
});

testCase(9, function () {
checkEval((0, eval)("try { eval(\"0b1_0\"); \"ok\" }\n\t\t              catch (e) { e.constructor.name }"), "ok");
});

testCase(10, function () {
checkEval((0, eval)("try { eval(\"0o1_0\"); \"ok\" }\n\t\t              catch (e) { e.constructor.name }"), "ok");
});

testCase(11, function () {
checkEval((0, eval)("try { eval(\"1_0n\"); \"ok\" }\n\t\t              catch (e) { e.constructor.name }"), "ok");
});

testCase(12, function () {
checkEval(String(1_000) + "," + String(0.5_1) + "," + String(0x1_0), "1000,0.51,16");
});

testCase(13, function () {
checkEval((0, eval)("try { eval(\"\\\"use strict\\\"; \\\"\\\\1\\\"\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(14, function () {
checkEval((0, eval)("try { eval(\"\\\"use strict\\\"; \\\"\\\\08\\\"\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(15, function () {
checkEval((0, eval)("try { eval(\"\\\"use strict\\\"; \\\"\\\\8\\\"\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(16, function () {
checkEval((0, eval)("try { eval(\"\\\"use strict\\\"; \\\"\\\\9\\\"\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(17, function () {
checkEval((0, eval)("try { eval(\"\\\"\\\\1\\\"; \\\"use strict\\\"\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(18, function () {
checkEval((0, eval)("try { eval(\"\\\"use strict\\\"; var x = \\\"\\\\1\\\"\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(19, function () {
checkEval((0, eval)("try { eval(\"function f() { \\\"use strict\\\"; return \\\"\\\\1\\\" }\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(20, function () {
checkEval((0, eval)("try { eval(\"\\\"use strict\\\"; ({\\\"\\\\1\\\": 1})\"); \"no throw\" }\n\t\t              catch (e) { e.constructor.name }"), "SyntaxError");
});

testCase(21, function () {
checkEval(eval('"\\1"').charCodeAt(0), "1");
});

testCase(22, function () {
checkEval(eval('"\\8"'), "8");
});

testCase(23, function () {
checkEval(eval('"use strict"; "\\0"').charCodeAt(0), "0");
});

testCase(24, function () {
checkEval(eval('"use strict"; "ok"'), "ok");
});

;__ce.end(undefined);
