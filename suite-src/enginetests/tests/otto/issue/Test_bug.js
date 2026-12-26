/*---
description: otto issue::Test_bug
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "abc:\n            while (true) {\n                eval(\"continue abc\");\n            }\n        ");
});

testCase(1, function () {
checkThrows("SyntaxError", "eval(\"return\");\n        ");
});

testCase(2, function () {
checkThrows("SyntaxError", "Function.call(this, \"var x / = 1;\");\n        ");
});

;__ce.end(undefined);
