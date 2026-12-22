/*---
description: jillclimb lower_binding::global_eligibility_per_realm
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
{
  function f() {
    return 42;
  }
}
checkEval(typeof f === "function" ? f() : f, "42");


;__ce.end(undefined);
