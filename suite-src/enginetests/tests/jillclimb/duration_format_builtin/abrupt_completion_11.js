/*---
description: jillclimb duration_format_builtin::abrupt_completion_11
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
new Intl.DurationFormat("en", {
  milliseconds: "numeric",
  millisecondsDisplay: "always",
});

});

;__ce.end(undefined);
