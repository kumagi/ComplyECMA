/*---
description: otto issue::Test_S7_3_A2_1_T1
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "eval(\"'\\u000Astr\\u000Aing\\u000A'\")\n        ");

;__ce.end(undefined);
