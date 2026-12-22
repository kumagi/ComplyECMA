/*---
description: jillclimb method::script::class_keys
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let C = 42;
let n = 0;
try {
  C = class C {
    [++n]() {}
    static [C]() {}
    [++n]() {}
  };
} catch (e) {
  if (e.name === "ReferenceError") n += 10;
}
checkEval(C === 42 && n === 11, "true");


;__ce.end(undefined);
