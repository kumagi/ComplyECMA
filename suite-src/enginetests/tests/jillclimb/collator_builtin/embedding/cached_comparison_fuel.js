/*---
description: jillclimb collator_builtin::embedding::cached_comparison_fuel
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const cmp = Intl.Collator("en-u-kn").compare;
const left = "é𝟐".repeat(512);
const right = "e\u030102".repeat(512);
let done = false;
try {
  done = cmp(left, right) === 0;
} catch (error) {
  done = false;
}
checkEval(done, "true");


;__ce.end(undefined);
