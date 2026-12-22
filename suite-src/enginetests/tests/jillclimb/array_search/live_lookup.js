/*---
description: jillclimb array_search::live_lookup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let p = new Proxy(
  {},
  {
    has() {
      Object.defineProperty(o, "0", { value: 7 });
      return true;
    },
    get() {
      throw 9;
    },
  },
);
let o = Object.create(p);
Object.defineProperty(o, "length", { value: 1 });
checkEval(Array.prototype.indexOf.call(o, 7) === 0, "true");


;__ce.end(undefined);
