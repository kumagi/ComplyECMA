/*---
description: jint ClassTests::ComputedSuperPropertySurvivesAnAwaitInThePropertyExpression
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
class Base { constructor() {} }
Base.prototype.value = 'from base';
class Derived extends Base {
    async read() { return super[await Promise.resolve('value')]; }
}

var result = 'pending';
new Derived().read().then(v => result = v);
result;
;
checkAsync(function () {
return result;
}, "from base");

;__ce.end(undefined, $DONE);
