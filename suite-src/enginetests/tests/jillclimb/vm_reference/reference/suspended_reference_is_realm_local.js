/*---
description: jillclimb vm_reference::reference::suspended_reference_is_realm_local
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
"use strict";
function* write() {
  return missing = yield 1;
}
let iterator = write();
checkEval(iterator.next().value, "1");


;__ce.end(undefined);
