/*---
description: jillclimb array_from_async::public::sync_fallback
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ok = false, a = [Promise.resolve(40), 2], self = {};
a[Symbol.asyncIterator] = null;
Array.fromAsync(a, function(v, i) {
  if (this !== self || arguments.length !== 2) throw 1;
  return Promise.resolve(v + i);
}, self).then(v => {
  ok = v.length === 2 && v[0] === 40 && v[1] === 3;
});
checkEval(!ok, "true");


;__ce.end(undefined);
