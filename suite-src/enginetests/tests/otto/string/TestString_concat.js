/*---
description: otto string::TestString_concat
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
"".concat()
;
checkEval("".concat("abc", "def"), "abcdef");
checkEval("".concat("abc", undefined, "def"), "abcundefineddef");

;__ce.end(undefined);
