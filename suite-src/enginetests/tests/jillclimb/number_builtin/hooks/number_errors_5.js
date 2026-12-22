/*---
description: jillclimb number_builtin::hooks::number_errors_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
(42).toFixed({
  valueOf: function() {
    return 1n;
  },
});

});

;__ce.end(undefined);
