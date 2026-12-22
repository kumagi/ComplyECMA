/*---
description: jillclimb promise_builtin::guest::primitive_species_stops_chaining
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const get = Object.getOwnPropertyDescriptor(Promise, Symbol.species).get;
const p = Promise.resolve(3);
let reads = 0;
p.constructor = {
  get [Symbol.species]() {
    reads++;
    return 3;
  },
};
let blocked = false;
try {
  p.then(() => {
    throw 1;
  });
} catch (e) {
  blocked = e instanceof TypeError;
}
checkEval(blocked && reads === 1 && get.call(null) === null
  && Object.is(get.call(-0), -0), "true");


;__ce.end(undefined);
