/*---
description: jillclimb view_reflect::immutable_indices_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var t = new Uint8Array(0),
  r = {},
  v = {
    valueOf() {
      throw 9;
    },
  };
checkEval(Reflect.set(t, "NaN", v, r) && !("NaN" in r) && Reflect.set(t, 0, v, r), "true");


;__ce.end(undefined);
