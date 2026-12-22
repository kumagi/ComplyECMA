/*---
description: jillclimb json_builtin::embedding::frame_budget
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function next(k, n) {
  if (n > 0) JSON.stringify(n - 1, next);
  return n;
}
let text;
try {
  text = JSON.stringify(600, next);
} catch (e) {
  text = "caught";
}
checkEval(text === "600", "true");


;__ce.end(undefined);
