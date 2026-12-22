/*---
description: jillclimb lower_resource::resource::reverse_disposal_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0, r = {};
r[Symbol.dispose] = () => n++;
for (let i = 0; i < 3; i++) {
  if (i === 1) continue;
  using a = r;
  if (i === 2) break;
}
checkEval(n, "2");


;__ce.end(undefined);
