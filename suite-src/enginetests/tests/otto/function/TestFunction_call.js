/*---
description: otto function::TestFunction_call
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Function.prototype.call.length
;
checkEval(String.prototype.substring.call("abc", 1, 11), "bc");

;__ce.end(undefined);
