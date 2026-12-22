/*---
description: jillclimb number_builtin::hooks::constructor_and_predicates_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = {
  valueOf: function() {
    return 42n;
  },
};
checkEval(new Number(a).valueOf() === 42, "true");


;__ce.end(undefined);
