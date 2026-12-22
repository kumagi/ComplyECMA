/*---
description: jillclimb number_builtin::hooks::number_errors_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Number.prototype.toFixed.call(null, {
  valueOf: function() {
    throw 23;
  },
});

});

;__ce.end(undefined);
