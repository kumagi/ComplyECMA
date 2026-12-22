/*---
description: jillclimb view_reflect::define_element_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(1), n = 0;
try {
  Object.defineProperty(a, 1, {
    get value() {
      n++;
      return 7;
    },
  });
} catch (e) {
  if (e instanceof TypeError) n++;
}
checkEval(n === 2, "true");


;__ce.end(undefined);
