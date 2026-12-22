/*---
description: jillclimb vm_reference::reference::direct_reads_spend_fuel_once
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let total = 0, count = 0, delta = 3;
while (count < 512) total = total + count + delta, count = count + 1;
checkEval(total, "132352");


;__ce.end(undefined);
