/*---
description: jillclimb vm_function::derived_return
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let hits = 0, value = {}, errors = 0;
class A extends null {
  x = ++hits;
  constructor(v) {
    return v;
  }
}
try {
  new A();
} catch (e) {
  if (e.name === "ReferenceError") errors++;
}
try {
  new A(1);
} catch (e) {
  if (e.name === "TypeError") errors++;
}
try {
  new (class extends null {})();
} catch (e) {
  if (e.name === "TypeError") errors++;
}
checkEval(new A(value) === value && hits === 0 && errors === 3, "true");


;__ce.end(undefined);
