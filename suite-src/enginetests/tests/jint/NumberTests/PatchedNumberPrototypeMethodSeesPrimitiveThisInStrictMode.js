/*---
description: jint NumberTests::PatchedNumberPrototypeMethodSeesPrimitiveThisInStrictMode
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Number.prototype.styp = function () { 'use strict'; return typeof this; };
;
checkEval((5).styp(), "number");

;__ce.end(undefined);
