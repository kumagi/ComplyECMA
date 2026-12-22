/*---
description: jillclimb view_reference::indices_and_names_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Float32Array(4);
a[1] = 7.5;
a[1] += 1;
checkEval(a[1] === 8.5 && a[1.25] === undefined, "true");


;__ce.end(undefined);
