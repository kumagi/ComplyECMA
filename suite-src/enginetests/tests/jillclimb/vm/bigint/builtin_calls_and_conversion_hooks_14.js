/*---
description: jillclimb vm::bigint::builtin_calls_and_conversion_hooks_14
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
(42n).toString({
  valueOf: function() {
    return undefined;
  },
});

});

;__ce.end(undefined);
