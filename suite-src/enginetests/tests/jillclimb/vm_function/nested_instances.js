/*---
description: jillclimb vm_function::nested_instances
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
class C {
  x = ++n;
  next = n < 128 ? new C() : null;
}
let c = new C(), i = 1;
while (c !== null) {
  if (c.x !== i) throw i;
  i++;
  c = c.next;
}
checkEval(n === 128 && i === 129, "true");


;__ce.end(undefined);
