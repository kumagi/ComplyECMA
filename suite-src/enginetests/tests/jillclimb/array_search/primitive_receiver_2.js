/*---
description: jillclimb array_search::primitive_receiver_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Array.prototype.lastIndexOf.call("αβγβ", "β") === 3
  && Array.prototype.includes.call("abc", "c", 1), "true");


;__ce.end(undefined);
