/*---
description: jillclimb object_builtin::embedding::conversions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "",
  k = {
    toString() {
      log += "K";
      return "x";
    },
  };
try {
  Object.hasOwn(null, k);
} catch (e) {
  if (e.name === "TypeError") log += "A";
}
try {
  Object.prototype.hasOwnProperty.call(null, k);
} catch (e) {
  if (e.name === "TypeError") log += "B";
}
checkEval(log === "AKB", "true");


;__ce.end(undefined);
