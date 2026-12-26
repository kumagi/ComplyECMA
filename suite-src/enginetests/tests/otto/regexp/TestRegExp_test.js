/*---
description: otto regexp::TestRegExp_test
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
RegExp.prototype.test.length
;
checkEval(RegExp.prototype.test.prototype, "undefined");

;__ce.end(undefined);
