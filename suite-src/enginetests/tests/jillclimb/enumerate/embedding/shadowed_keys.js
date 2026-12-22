/*---
description: jillclimb enumerate::embedding::shadowed_keys
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let names = "", base = { x: 1, missing: 2, last: 3 }, t = Object.create(base);
let p = new Proxy(t, {
  ownKeys() {
    return ["x", Symbol(), "missing", "y"];
  },
  getOwnPropertyDescriptor(t, k) {
    if (k === "missing") return undefined;
    return {
      enumerable: k !== "x",
      configurable: true,
      get() {
        throw 1;
      },
    };
  },
});
Reflect.ownKeys =
  Reflect.getOwnPropertyDescriptor =
  Reflect.getPrototypeOf =
    function() {
      throw 2;
    };
for (let key in p) names += key + " ";
checkEval(names === "y missing last ", "true");


;__ce.end(undefined);
