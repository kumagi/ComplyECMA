/*---
description: jillclimb template::tagged_execution_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let f = s => s;
let a = f`x`;
checkEval(Object.isFrozen(a) && Object.isFrozen(a.raw)
  && Object.getPrototypeOf(a.raw) === Array.prototype, "true");


;__ce.end(undefined);
