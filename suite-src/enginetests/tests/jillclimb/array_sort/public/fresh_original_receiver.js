/*---
description: jillclimb array_sort::public::fresh_original_receiver
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const proto = new Proxy(
  {},
  {
    has(t, k) {
      if (k !== "0") return false;
      Object.defineProperty(a, k, { value: 7, writable: true });
      return true;
    },
    get() {
      throw 1;
    },
    set() {
      throw 2;
    },
  },
);
const a = Object.create(proto);
Object.defineProperty(a, "length", { value: 2 });
checkEval(Array.prototype.sort.call(a) === a && a[0] === 7, "true");


;__ce.end(undefined);
