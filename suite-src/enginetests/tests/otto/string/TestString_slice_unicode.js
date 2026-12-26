/*---
description: otto string::TestString_slice_unicode
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
"uñiçode".slice()
;
checkEval("uñiçode".slice(0), "uñiçode");
checkEval("uñiçode".slice(0,11), "uñiçode");
checkEval("uñiçode".slice(0,-1), "uñiçod");
checkEval("uñiçode".slice(-1,11), "e");
checkEval("发送 213123".slice(0,2), "发送");

;__ce.end(undefined);
