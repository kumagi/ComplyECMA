/*---
description: jint ClassTests::NonComputedSuperPropertyResolvesItsBaseBeforeTheArguments
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class Base { constructor() {} method() { return 'called'; } }
class Derived extends Base {
    call() { return super.method(detach()); }
}
function detach() { Object.setPrototypeOf(Derived.prototype, null); return 0; }

checkEval(new Derived().call(), "called");

;__ce.end(undefined);
