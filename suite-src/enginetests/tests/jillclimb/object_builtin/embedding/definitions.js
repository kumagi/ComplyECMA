/*---
description: jillclimb object_builtin::embedding::definitions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let attrs = { value: 9 };
let o = Object.create(null, {
  x: attrs,
  get y() {
    attrs.value = 3;
    return attrs;
  },
});
checkEval(Object.getPrototypeOf(o) === null && o.x === 9 && o.y === 3
  && !Object.getOwnPropertyDescriptor(o, "x").writable, "true");


;__ce.end(undefined);
