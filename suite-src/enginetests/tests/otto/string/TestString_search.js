/*---
description: otto string::TestString_search
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
"abc".search(/abc/)
;
checkEval("abc".search(/def/), "-1");
checkEval("abc".search(/c$/), "2");
checkEval("abc".search(/$/), "3");

;__ce.end(undefined);
