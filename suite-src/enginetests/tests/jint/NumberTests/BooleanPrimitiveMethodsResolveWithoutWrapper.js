/*---
description: jint NumberTests::BooleanPrimitiveMethodsResolveWithoutWrapper
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(true).toString()
;
checkEval((false).toString(), "false");
checkEval((true).valueOf(), "true");
Boolean.prototype.typ = function () { return typeof this; };
;
checkEval((true).typ(), "object");
Boolean.prototype.styp = function () { 'use strict'; return typeof this; };
;
checkEval((true).styp(), "boolean");

;__ce.end(undefined);
