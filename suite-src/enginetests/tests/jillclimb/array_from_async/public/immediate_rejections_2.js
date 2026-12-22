/*---
description: jillclimb array_from_async::public::immediate_rejections_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ok = false, s = {};
s[Symbol.asyncIterator] = 3;
Object.defineProperty(s, Symbol.iterator, {
  get() {
    throw 1;
  },
});
Array.fromAsync(s).then(null, e => {
  ok = e instanceof TypeError;
});
checkEval(!ok, "true");


;__ce.end(undefined);
