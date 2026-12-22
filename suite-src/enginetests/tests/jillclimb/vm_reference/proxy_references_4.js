/*---
description: jillclimb vm_reference::proxy_references_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var p = new Proxy(
  {},
  {
    set() {
      return false;
    },
    deleteProperty() {
      return false;
    },
  },
);
checkEval((p.x = 5) === 5 && (delete p.x) === false, "true");


;__ce.end(undefined);
