/*---
description: jint ConstructorShapeEligibilityTests::SelfAliasClosurePatternIsEligible
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function T() {
    var self = this;
    this.a = 1;
    this.get = function () { return self === this ? 'self' : 'other'; };
}
var t1 = new T();
var t2 = new T();
var t3 = new T();
;
checkEval(t1.get(), "self");
checkEval(t3.get(), "self");

;__ce.end(undefined);
