/*---
description: jillclimb array_from::public::default_arrays
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let s = Array.from("a🦭b"), a = Array.from({ length: 2, 1: "x" });
let n = Array.of(5);
checkEval(s.length === 3 && s[1] === "🦭" && a.length === 2 && Object.hasOwn(a, 0)
  && a[0] === undefined && a[1] === "x" && n.length === 1 && n[0] === 5, "true");


;__ce.end(undefined);
