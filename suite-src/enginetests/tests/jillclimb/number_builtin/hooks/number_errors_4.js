/*---
description: jillclimb number_builtin::hooks::number_errors_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
parseInt(123n, 16n);

});

;__ce.end(undefined);
