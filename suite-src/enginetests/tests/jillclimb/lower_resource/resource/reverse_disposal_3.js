/*---
description: jillclimb lower_resource::resource::reverse_disposal_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0, r = {};
r[Symbol.dispose] = () => n++;
try {
  using a = r, b = missing, c = r;
} catch (e) {
  n += 2;
}
checkEval(n, "3");


;__ce.end(undefined);
