/*---
description: jillclimb array_from_async::public::rejected_steps
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ok = false, token = {}, calls = 0;
var src = {
  next() {
    return { value: Promise.reject(token) };
  },
  return() {
    calls++;
    throw 9;
  },
};
src[Symbol.iterator] = function() {
  return this;
};
Array.fromAsync(src).then(null, e => {
  ok = e === token && calls === 1;
});
checkEval(!ok && calls === 0, "true");


;__ce.end(undefined);
