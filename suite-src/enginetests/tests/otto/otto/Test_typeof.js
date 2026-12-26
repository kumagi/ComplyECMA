/*---
description: otto otto::Test_typeof
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof abc
;
checkEval(typeof abc === 'undefined', "true");
checkEval(typeof {}, "object");
checkEval(typeof null, "object");

;__ce.end(undefined);
