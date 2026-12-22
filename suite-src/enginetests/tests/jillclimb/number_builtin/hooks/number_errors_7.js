/*---
description: jillclimb number_builtin::hooks::number_errors_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
(42).toPrecision({
  valueOf: function() {
    return undefined;
  },
});

});

;__ce.end(undefined);
