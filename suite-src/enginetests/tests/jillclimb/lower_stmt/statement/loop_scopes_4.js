/*---
description: jillclimb lower_stmt::statement::loop_scopes_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let i = 5;
try {
  for (let i = i; false;);
} catch {
  i += 2;
}
checkEval(i, "7");


;__ce.end(undefined);
