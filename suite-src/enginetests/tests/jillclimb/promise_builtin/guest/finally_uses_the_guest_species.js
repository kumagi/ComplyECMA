/*---
description: jillclimb promise_builtin::guest::finally_uses_the_guest_species
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = 0;
function C(executor) {
  trace = trace * 10 + 3;
  executor(n => {
    trace = trace * 10 + n;
  }, e => {
    throw e;
  });
  this.then = fn => fn();
}
const obj = { constructor: {} };
obj.constructor[Symbol.species] = C;
obj.cleanup = Promise.prototype.finally;
obj.then = f => {
  trace = 1;
  return f(7);
};
const result = obj.cleanup(() => {
  trace = trace * 10 + 2;
  return 4;
});
checkEval(trace === 1234 && result === 7, "true");


;__ce.end(undefined);
