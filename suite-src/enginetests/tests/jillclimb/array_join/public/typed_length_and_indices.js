/*---
description: jillclimb array_join::public::typed_length_and_indices
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array([7, 8]);
Object.defineProperty(a, "length", { value: 4 });
Uint8Array.prototype[2] = 9;
checkEval(a.join("-") === "7-8" && Array.prototype.join.call(a, "-") === "7-8--"
  && a.toString === Array.prototype.toString && a.toString() === "7,8", "true");


;__ce.end(undefined);
