/*---
description: jillclimb object_environment::receivers_and_direct_eval
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function test() {
  let hits = 0,
    o = {
      get m() {
        hits++;
        return function() {
          return this;
        };
      },
    };
  with (o) { return m(delete o.m) === o && hits === 1 && !("m" in o); }
}
checkEval(test(), "true");


;__ce.end(undefined);
