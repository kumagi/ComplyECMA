/*---
description: jillclimb vm_function::nested_derived_instances
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class A {
  constructor(n) {
    this.n = n;
  }
}
class B extends A {
  next = this.n > 0 ? new B(this.n - 1) : null;
}
let i = 127;
try {
  let item = new B(i);
  while (item !== null) {
    if (item.n !== i) throw i;
    i--;
    item = item.next;
  }
} catch (e) {
  i = 0;
}
checkEval(i === -1, "true");


;__ce.end(undefined);
