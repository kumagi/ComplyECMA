/*---
description: jillclimb array_from_async::public::restore_dormant_mapper
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let ok = false, trace = "", release;
const target = {}, token = {}, context = {};
const gate = new Promise(r => {
  release = r;
});
const source = {
  [Symbol.asyncIterator]() {
    return this;
  },
  get next() {
    trace += "N";
    let first = true;
    return function() {
      if (this !== source) throw token;
      if (!first) {
        trace += "D";
        return { done: true };
      }
      first = false;
      trace += "V";
      return { value: token };
    };
  },
};
function C() {
  trace += "C";
  Object.defineProperty(source, "next", {
    get() {
      throw token;
    },
  });
  return target;
}
Array.fromAsync.call(C, source, function(v, i) {
  if (this !== context || v !== token || i !== 0) throw token;
  trace += "M";
  return gate;
}, context).then(a => {
  ok = a === target && a[0] === token && a.length === 1 && trace === "NCVMRD";
});
Promise.resolve().then(() => {
  trace += "R";
  release(token);
});
checkEval(!ok && trace === "NCV", "true");


;__ce.end(undefined);
