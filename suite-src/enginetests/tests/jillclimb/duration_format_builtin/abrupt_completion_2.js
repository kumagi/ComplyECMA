/*---
description: jillclimb duration_format_builtin::abrupt_completion_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
Intl.DurationFormat();

});

;__ce.end(undefined);
