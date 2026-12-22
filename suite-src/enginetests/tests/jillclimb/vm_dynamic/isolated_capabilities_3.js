/*---
description: jillclimb vm_dynamic::isolated_capabilities_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(eval?.(...['42']), "42");

;__ce.end(undefined);
