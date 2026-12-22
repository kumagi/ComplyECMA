/*---
description: jillclimb array_from_async::public::parked_string_indices
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let ok = false;
String.prototype[Symbol.iterator] = undefined;
Array.fromAsync("\ud83d\ude00\ud800").then(a => {
  ok = a.length === 3 && a[0] === "\ud83d"
    && a[1] === "\ude00" && a[2] === "\ud800";
});
String.prototype[Symbol.iterator] = function() {
  throw 1;
};
checkEval(!ok, "true");


;__ce.end(undefined);
