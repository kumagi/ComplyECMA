/*---
description: jillclimb disposable_builtin::script::prototype
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function Target() {}
const x = Reflect.construct(DisposableStack, [], Target);
x.constructor = null;
const moved = DisposableStack.prototype.move.call(x);
checkEval(Object.getPrototypeOf(x) === Target.prototype
  && Object.getPrototypeOf(moved) === DisposableStack.prototype
  && !moved.disposed, "true");


;__ce.end(undefined);
