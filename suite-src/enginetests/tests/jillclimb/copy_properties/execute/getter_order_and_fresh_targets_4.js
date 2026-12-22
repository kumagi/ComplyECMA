/*---
description: jillclimb copy_properties::execute::getter_order_and_fresh_targets_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let s = 0; const o = {get a(){s = 1; throw 7}, get b(){s = 2}};
         try { let t = {...o}; } catch(e){s = s*10 + e}; checkEval(s === 17, "true");

;__ce.end(undefined);
