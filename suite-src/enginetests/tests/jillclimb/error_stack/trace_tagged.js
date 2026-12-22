/*---
description: jillclimb error_stack::trace_tagged
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
function tag() { return 0; }
tag
  `first`
  `second`;

});

;__ce.end(undefined);
