/*---
description: jillclimb object_builtin::embedding::numeric_names_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let arr = [], fn = () => 42;
arr.__defineGetter__(234567, fn);
checkEval(arr.length === 234568 && arr.__lookupGetter__(234567) === fn
  && arr[234567] === 42, "true");


;__ce.end(undefined);
