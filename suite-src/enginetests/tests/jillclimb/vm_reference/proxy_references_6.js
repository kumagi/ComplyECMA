/*---
description: jillclimb vm_reference::proxy_references_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var n = 0, t = {};
Object.defineProperty(t, "x", { value: 4 });
var p = new Proxy(t, {
  get() {
    return 3;
  },
  set() {
    return true;
  },
  deleteProperty() {
    return true;
  },
});
try {
  p.x;
} catch (e) {
  if (e instanceof TypeError) n++;
}
try {
  p.x = 9;
} catch (e) {
  if (e instanceof TypeError) n++;
}
try {
  delete p.x;
} catch (e) {
  if (e instanceof TypeError) n++;
}
checkEval(n === 3 && t.x === 4, "true");


;__ce.end(undefined);
