/*---
description: jillclimb lower_member::member_execution_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let i = 0;
null?.[i++]?.(i++);
checkEval(i === 0, "true");


;__ce.end(undefined);
