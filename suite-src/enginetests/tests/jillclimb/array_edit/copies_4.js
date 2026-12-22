/*---
description: jillclimb array_edit::copies_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = Array.prototype.toReversed.call("ab");
let b = Array.prototype.with.call("abc", 1, true);
checkEval(a[0] === "b" && a[1] === "a" && b[0] === "a" && b[1] === true && b[2] === "c", "true");


;__ce.end(undefined);
