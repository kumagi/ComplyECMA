/*---
description: otto error::TestError_instanceof
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((new TypeError()) instanceof Error, "true");

;__ce.end(undefined);
