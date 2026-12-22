/*---
description: jillclimb duration_format_builtin::abrupt_completion_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
new Intl.DurationFormat("en", { fractionalDigits: 1n });

});

;__ce.end(undefined);
