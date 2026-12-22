/*---
description: jillclimb vm_reference::ordering_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n=0;let obj={ p: 3 };let k={toString:function(){n=n*10+1;return 'p'}};obj[k]+=(n=n*10+2);checkEval(n===12 && obj.p===15, "true");

;__ce.end(undefined);
