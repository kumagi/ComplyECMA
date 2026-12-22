/*---
description: jillclimb array_from_async::public::destination_errors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ok = false, calls = 0;
var src = {
  next() {
    return { value: 1 };
  },
  return() {
    calls++;
    return {};
  },
};
function C() {
  return Object.preventExtensions({});
}
src[Symbol.asyncIterator] = function() {
  return this;
};
Array.fromAsync.call(C, src).then(null, e => {
  ok = e instanceof TypeError && calls === 1;
});
checkEval(!ok, "true");


;__ce.end(undefined);
