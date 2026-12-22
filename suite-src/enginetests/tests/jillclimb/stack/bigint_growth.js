/*---
description: jillclimb stack::bigint_growth
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0x100000000n;
for (let i = 0; i < 96; ++i) n += 1n;
checkEval(n === 0x100000060n && n - 8n === 0x100000058n, "true");


;__ce.end(undefined);
