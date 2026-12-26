/*---
description: otto string::TestString_toCase
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
"abc".toLowerCase()
;
checkEval("ABC".toLowerCase(), "abc");
checkEval("abc".toLocaleLowerCase(), "abc");
checkEval("ABC".toLocaleLowerCase(), "abc");
checkEval("abc".toUpperCase(), "ABC");
checkEval("ABC".toUpperCase(), "ABC");
checkEval("abc".toLocaleUpperCase(), "ABC");
checkEval("ABC".toLocaleUpperCase(), "ABC");

;__ce.end(undefined);
