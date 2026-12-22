/*---
description: jillclimb activation_snapshot::malformed_arguments
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(x, y) {
  return { args: arguments, read: () => x + "|" + y };
}
const a = f(17, 17), b = f(17, 17);
checkEval(delete a.args[0], "true");


;__ce.end(undefined);
