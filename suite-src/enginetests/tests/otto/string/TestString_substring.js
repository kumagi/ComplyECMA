/*---
description: otto string::TestString_substring
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
"abc".substring()
;
checkEval("abc".substring(0), "abc");
checkEval("abc".substring(0,11), "abc");
checkEval("abc".substring(11,0), "abc");
checkEval("abc".substring(0,-1), "");
checkEval("abc".substring(-1,11), "abc");
checkEval("abc".substring(11,1), "bc");
checkEval("abc".substring(1), "bc");
checkEval("abc".substring(Infinity, Infinity), "");

;__ce.end(undefined);
