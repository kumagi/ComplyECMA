/*---
description: jillclimb array_from_async::public::destination_errors_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ok = false, calls = 0, token = {};
var src = {
  next() {
    return { done: true };
  },
  return() {
    calls++;
    return {};
  },
};
function C() {
  return {
    set length(v) {
      throw token;
    },
  };
}
src[Symbol.asyncIterator] = function() {
  return this;
};
Array.fromAsync.call(C, src).then(null, e => {
  ok = e === token && calls === 0;
});
checkEval(!ok, "true");


;__ce.end(undefined);
