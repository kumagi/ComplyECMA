/*---
description: jillclimb array_from_async::public::frozen_iterator_as_destination
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ok = false, trace = "", token = {};
var s = {
  [Symbol.asyncIterator]() {
    trace += "A";
    return this;
  },
  next() {
    if (trace !== "AC") throw token;
    trace += "N";
    return { value: this };
  },
  return() {
    trace += "R";
    return Promise.reject(token);
  },
};
Object.defineProperty(s, "0", { value: -0 });
function C() {
  trace += "C";
  return s;
}
Array.fromAsync.call(C, s, (v, k) => {
  if (v !== s || k !== 0) throw token;
  trace += "M";
  return s;
}).then(null, e => {
  ok = e instanceof TypeError && e !== token && trace === "ACNMR"
    && Object.is(s[0], -0) && !Object.hasOwn(s, "length");
});
checkEval(!ok && trace === "ACN", "true");


;__ce.end(undefined);
