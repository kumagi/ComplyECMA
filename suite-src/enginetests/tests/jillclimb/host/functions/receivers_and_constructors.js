/*---
description: jillclimb host::functions::receivers_and_constructors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function C(x, ...xs) {
  if (new.target !== C) throw 1;
  this.get = () => this.n;
  this.n = x + xs[0] + xs.length;
  return 44;
}
const c = new C(3, 4);
checkEval(c.get(), "8");


;__ce.end(undefined);
