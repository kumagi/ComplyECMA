/*---
description: otto issue::Test_7_3_3
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "eval(\"//\\u2028 =;\");\n        ");

;__ce.end(undefined);
