/*---
description: jillclimb array_from_async::public::sync_fallback_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ok = false;
Array.fromAsync("a🦭b").then(v => {
  ok = v.length === 3 && v[1] === "🦭";
});
checkEval(!ok, "true");


;__ce.end(undefined);
