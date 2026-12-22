/*---
description: jillclimb view_reflect::enumerable_trap_fields
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = new Uint8Array([1, 2]);
const seen = [];
const p = new Proxy(a, {
  getOwnPropertyDescriptor(t, k) {
    seen.push(k);
    return {
      configurable: true,
      enumerable: k === "0",
      get value() {
        seen.push("value");
        return -1;
      },
    };
  },
});
checkEval(Object.keys(new Proxy(p, {})).join() === "0"
  && seen.join() === "0,value,1,value", "true");


;__ce.end(undefined);
