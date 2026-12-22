/*---
description: jillclimb lower_iteration::iteration::enumerable_keys_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
for (var k in "a\u{1f4a1}") n += 1;
checkEval(n, "3");


;__ce.end(undefined);
