/*---
description: jillclimb array_from_async::public::immediate_rejections
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ok = false, s = {}, seen = 0;
Object.defineProperty(s, Symbol.asyncIterator, {
  get() {
    seen++;
    return 3;
  },
});
Object.defineProperty(s, Symbol.iterator, {
  get() {
    throw 1;
  },
});
Array.fromAsync(s, null).then(null, e => {
  ok = e instanceof TypeError && seen === 0;
});
checkEval(seen === 0 && !ok, "true");


;__ce.end(undefined);
