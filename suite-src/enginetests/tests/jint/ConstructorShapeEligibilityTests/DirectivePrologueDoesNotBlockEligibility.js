/*---
description: jint ConstructorShapeEligibilityTests::DirectivePrologueDoesNotBlockEligibility
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function T() { 'use strict'; this.a = 1; } var t1 = new T(); var t2 = new T(); var t3 = new T();
;
checkEval(t1.a, "1");
checkEval(t3.a, "1");

;__ce.end(undefined);
