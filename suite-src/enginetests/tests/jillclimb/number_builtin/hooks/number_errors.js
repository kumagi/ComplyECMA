/*---
description: jillclimb number_builtin::hooks::number_errors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
isFinite(1n);

});

;__ce.end(undefined);
