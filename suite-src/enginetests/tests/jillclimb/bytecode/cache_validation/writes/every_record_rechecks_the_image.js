/*---
description: jillclimb bytecode::cache_validation::writes::every_record_rechecks_the_image
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function answer(n) {
  return n + "🪁".length;
}
checkEval(answer(40), "42");


;__ce.end(undefined);
