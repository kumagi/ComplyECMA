/*---
description: jillclimb json_builtin::embedding::numeric_scalars
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(JSON.stringify([NaN, Infinity, -Infinity, -0, 1e21, {
  toJSON() {
    return NaN;
  },
}])
  === "[null,null,null,0,1e+21,null]", "true");


;__ce.end(undefined);
