/*---
description: jillclimb array_join::public::to_string_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = [2];
a.join = function() {
  return this === a && arguments.length === 0;
};
checkEval(a.toString(), "true");


;__ce.end(undefined);
