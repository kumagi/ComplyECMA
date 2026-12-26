/*---
description: otto issue::Test_issue262
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "eval(\"42 = 42;\");\n        ");

;__ce.end(undefined);
