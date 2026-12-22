/*---
description: jillclimb duration_format_builtin::abrupt_completion_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
new Intl.DurationFormat("en", 1);

});

;__ce.end(undefined);
