/*---
description: jillclimb array_from_async::public::rejected_trap_awaits_close
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ok = false, token = {}, trace = 0;
var items = {
  next() {
    return { value: 2 };
  },
  return() {
    trace = 10 * trace + 2;
    return {
      then(r) {
        trace = 10 * trace + 3;
        r(0);
      },
    };
  },
};
items[Symbol.asyncIterator] = function() {
  return this;
};
function C() {
  return new Proxy(
    {},
    {
      defineProperty(t, k, d) {
        trace = 1;
        throw token;
      },
    },
  );
}
Array.fromAsync.call(C, items).then(null, e => {
  ok = e === token && trace === 123;
});
checkEval(!ok && trace === 0, "true");


;__ce.end(undefined);
