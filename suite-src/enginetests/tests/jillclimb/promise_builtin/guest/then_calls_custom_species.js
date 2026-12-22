/*---
description: jillclimb promise_builtin::guest::then_calls_custom_species
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let seen = 0;
function C(e) {
  this.tag = 7;
  e(n => {
    seen = n;
  }, n => {
    seen = -n;
  });
}
const p = Promise.resolve(18);
const ctor = {};
ctor[Symbol.species] = C;
p.constructor = ctor;
const child = p.then(n => {
  throw n;
});
checkEval(child.tag === 7 && seen === 0, "true");


;__ce.end(undefined);
