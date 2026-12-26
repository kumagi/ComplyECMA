/*---
description: otto otto::TestUnicode
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var abc = eval("\"a\uFFFFa\"");
;
checkEval(abc.length, "3");
checkEval(abc != "aa", "true");
checkEval(abc[1] === "￿", "true");

;__ce.end(undefined);
