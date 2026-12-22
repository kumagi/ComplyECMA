/*---
description: jillclimb array_join::public::join
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = new Array(4);
Array.prototype[1] = 7;
a[2] = null;
a[3] = true;
checkEval(a.join() === ",7,,true" && a.join(null) === "null7nullnulltrue", "true");


;__ce.end(undefined);
