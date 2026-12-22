/*---
description: jillclimb number_builtin::hooks::constructor_and_predicates_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = {
  valueOf: function() {
    throw 42;
  },
};
checkEval(!Number.isFinite(a) && !Number.isNaN(a) && !Number.isInteger(a)
  && !Number.isSafeInteger(a), "true");


;__ce.end(undefined);
