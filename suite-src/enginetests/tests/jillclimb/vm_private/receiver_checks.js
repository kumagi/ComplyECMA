/*---
description: jillclimb vm_private::receiver_checks
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let failures = 0;
class C {
  #x;
  write(t) {
    t.#x = 17;
  }
  has(t) {
    return #x in t;
  }
  get(t) {
    return t?.#x;
  }
}
let c = new C(), fake = { "#x": 1 };
try {
  c.write(fake);
} catch (e) {
  if (e instanceof TypeError) failures++;
}
try {
  c.has(null);
} catch (e) {
  if (e instanceof TypeError) failures++;
}
try {
  c.get(3);
} catch (e) {
  if (e instanceof TypeError) failures++;
}
let empty = c.has(c) && c.get(c) === undefined && c.get(null) === undefined;
Object.freeze(c);
c.write(c);
checkEval(failures === 3 && empty && !c.has(fake) && fake["#x"] === 1 && c.get(c) === 17, "true");


;__ce.end(undefined);
