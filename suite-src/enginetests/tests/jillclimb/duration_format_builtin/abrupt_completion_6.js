/*---
description: jillclimb duration_format_builtin::abrupt_completion_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
new Intl.DurationFormat("en", { fractionalDigits: 9.01 });

});

;__ce.end(undefined);
