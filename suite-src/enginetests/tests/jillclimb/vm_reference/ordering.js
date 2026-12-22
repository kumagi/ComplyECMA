/*---
description: jillclimb vm_reference::ordering
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n=0;let obj={};let k={toString:function(){n=n*10+1;return 'p'}};obj[k]=(n=2); checkEval(n===21 && obj.p===2, "true");

;__ce.end(undefined);
