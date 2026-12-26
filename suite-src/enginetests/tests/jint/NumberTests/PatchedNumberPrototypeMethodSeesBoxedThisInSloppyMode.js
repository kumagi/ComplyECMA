/*---
description: jint NumberTests::PatchedNumberPrototypeMethodSeesBoxedThisInSloppyMode
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Number.prototype.typ = function () { return typeof this; };
;
checkEval((5).typ(), "object");
Number.prototype.dbl = function () { return this.valueOf() * 2; };
;
(21).dbl()
;
Number.prototype.typ = function () { return 'reassigned'; };
;
checkEval((5).typ(), "reassigned");

;__ce.end(undefined);
