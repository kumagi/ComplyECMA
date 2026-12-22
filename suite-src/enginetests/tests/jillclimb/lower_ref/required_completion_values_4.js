/*---
description: jillclimb lower_ref::required_completion_values_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let x = { n: 8 };
let f = () => x.n++;
let v = f();
function g() {
  throw x.n++;
}
try {
  g();
} catch (e) {
  v += e;
}
checkEval(v, "17");


;__ce.end(undefined);
