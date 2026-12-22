/*---
description: jillclimb temporal_builtin::constructors_and_getters_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const dur = new Temporal.Duration(-2, -1);
checkEval(dur.sign === -1 && !dur.blank && dur.abs().months === 1
  && dur.negated().years === 2, "true");


;__ce.end(undefined);
