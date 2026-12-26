/*---
description: otto string::TestString_length
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
"abc".length
;
checkEval("uñiçode".length, "7");
checkEval("😋".length, "2");

;__ce.end(undefined);
