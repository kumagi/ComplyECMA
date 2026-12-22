/*---
description: jillclimb vm_reference::reference::nested_targets
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a=1, b=2, c=3, r=a+=(b*=c+=4);
         a ||= 0; c &&= (a=2);
         { let b=100; b+=4; }
         checkEval(a===2 && b===14 && c===2 && r===15, "true");

;__ce.end(undefined);
