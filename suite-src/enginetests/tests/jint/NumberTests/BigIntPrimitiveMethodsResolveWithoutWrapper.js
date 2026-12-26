/*---
description: jint NumberTests::BigIntPrimitiveMethodsResolveWithoutWrapper
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(255n).toString(16)
;
checkEval((10n).valueOf().toString(), "10");
checkEval((12345678901234567890n).toString(), "12345678901234567890");
BigInt.prototype.typ = function () { return typeof this; };
;
checkEval((5n).typ(), "object");
BigInt.prototype.styp = function () { 'use strict'; return typeof this; };
;
checkEval((5n).styp(), "bigint");

;__ce.end(undefined);
