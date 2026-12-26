/*---
description: otto string::TestString_substring_unicode
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
"uñiçode".substring()
;
checkEval("uñiçode".substring(0), "uñiçode");
checkEval("uñiçode".substring(0,11), "uñiçode");
checkEval("uñiçode".substring(11,0), "uñiçode");
checkEval("uñiçode".substring(0,-1), "");
checkEval("uñiçode".substring(-1,11), "uñiçode");
checkEval("uñiçode".substring(1), "ñiçode");
checkEval("uñiçode".substring(Infinity, Infinity), "");

;__ce.end(undefined);
