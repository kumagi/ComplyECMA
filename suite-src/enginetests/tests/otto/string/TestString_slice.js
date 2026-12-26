/*---
description: otto string::TestString_slice
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
"abc".slice()
;
checkEval("abc".slice(0), "abc");
checkEval("abc".slice(0,11), "abc");
checkEval("abc".slice(0,-1), "ab");
checkEval("abc".slice(-1,11), "c");
abc = "abc"; checkEval(abc.slice(abc.length+1, 0), "");

;__ce.end(undefined);
