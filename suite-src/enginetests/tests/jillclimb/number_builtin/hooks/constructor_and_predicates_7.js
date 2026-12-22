/*---
description: jillclimb number_builtin::hooks::constructor_and_predicates_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = {
  valueOf: function() {
    return "0x2a";
  },
};
checkEval(isFinite(a) && !isNaN(a), "true");


;__ce.end(undefined);
