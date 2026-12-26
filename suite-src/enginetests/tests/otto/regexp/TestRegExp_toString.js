/*---
description: otto regexp::TestRegExp_toString
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
RegExp.prototype.toString.length
;
checkEval(RegExp.prototype.toString.prototype, "undefined");

;__ce.end(undefined);
