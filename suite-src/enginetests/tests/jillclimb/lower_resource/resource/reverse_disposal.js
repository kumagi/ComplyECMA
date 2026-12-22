/*---
description: jillclimb lower_resource::resource::reverse_disposal
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0, r = {}, s = {};
r[Symbol.dispose] = () => n = n * 10 + 1;
s[Symbol.dispose] = () => n = n * 10 + 2;
{
  using a = r;
  using b = s;
  Symbol = null;
  n = 3;
}
checkEval(n, "321");


;__ce.end(undefined);
