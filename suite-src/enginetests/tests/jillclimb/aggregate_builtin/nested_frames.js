/*---
description: jillclimb aggregate_builtin::nested_frames
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let depth = 60;
function nest() {
  if (depth === 0) return "done";
  depth -= 1;
  const entry = { toString: nest };
  try {
    return AggregateError([entry, entry], entry).message;
  } catch (e) {
    return "caught";
  }
}
checkEval(nest() === "done" && depth === 0, "true");


;__ce.end(undefined);
