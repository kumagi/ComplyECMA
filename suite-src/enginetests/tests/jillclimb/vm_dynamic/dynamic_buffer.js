/*---
description: jillclimb vm_dynamic::dynamic_buffer
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Function("let a=new Uint8Array(1);a[0]=42;return a[0]")(), "42");


;__ce.end(undefined);
