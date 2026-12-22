/*---
description: jillclimb view_reflect::numeric_spelling_boundaries_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(1);
checkEval(Reflect.set(a, 1000000000000000000000n, 9)
  && Reflect.get(a, "1000000000000000000000") === 9 && !Reflect.has(a, "1e+21")
  && !Reflect.defineProperty(a, "-0", { value: 5 })
  && Reflect.defineProperty(a, -0, { value: 5 }) && a[0] === 5, "true");


;__ce.end(undefined);
