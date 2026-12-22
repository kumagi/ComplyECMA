/*---
description: jillclimb vm_reference::ordering_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let n=0;let k={toString:function(){n=1;return 'p'}};try { null[k]+=(n=2);false } catch(e) {n===0}"), "true");

;__ce.end(undefined);
