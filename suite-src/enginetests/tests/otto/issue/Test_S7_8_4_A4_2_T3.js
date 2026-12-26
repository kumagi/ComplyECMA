/*---
description: otto issue::Test_S7_8_4_A4_2_T3
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n            \"\\a\"\n        "), "a");

;__ce.end(undefined);
