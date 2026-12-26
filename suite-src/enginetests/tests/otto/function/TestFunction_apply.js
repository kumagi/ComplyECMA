/*---
description: otto function::TestFunction_apply
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Function.prototype.apply.length
;
checkEval(String.prototype.substring.apply("abc", [1, 11]), "bc");

;__ce.end(undefined);
