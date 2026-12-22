/*---
description: jillclimb array_builtin::public::sparse_splice_observes_new_proxy
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const n = 1000000000, a = new Array(n + 4), marker = {}, data = {};
let next = n + 1, caught = false;
const parent = new Proxy(
  {},
  {
    has(t, k) {
      if (+k !== next++) throw 1;
      if (+k === n + 2) throw marker;
      return false;
    },
  },
);
const result = new Proxy(data, {
  defineProperty(t, k, d) {
    Object.setPrototypeOf(a, parent);
    return Reflect.defineProperty(t, k, d);
  },
});
a.constructor = {
  [Symbol.species]: function() {
    return result;
  },
};
a[n] = 7;
try {
  a.splice(3);
} catch (e) {
  caught = e === marker;
}
checkEval(caught && next === n + 3 && data[n - 3] === 7 && !("length" in data)
  && a[n] === 7 && a.length === n + 4, "true");


;__ce.end(undefined);
