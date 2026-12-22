/*---
description: jillclimb array_flat::mapping_errors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = "";
const target = new Proxy(
  {},
  {
    defineProperty(t, k, d) {
      trace += "d" + k;
      return k === "0";
    },
  },
);
const root = [1, 2, 3];
Object.defineProperty(root, "constructor", {
  get() {
    trace += "s";
    return {
      [Symbol.species]: function(n) {
        trace += n;
        return target;
      },
    };
  },
});
Reflect.defineProperty = function() {
  throw 1;
};
try {
  root.flatMap(0);
} catch (e) {
  if (e instanceof TypeError) trace += "x";
}
try {
  root.flatMap(x => {
    trace += "m" + x;
    return x;
  });
} catch (e) {
  if (e instanceof TypeError) trace += "y";
}
const sealed = [1];
sealed.constructor = {
  [Symbol.species]: function(n) {
    if (n !== 0) throw 2;
    return Object.preventExtensions({});
  },
};
try {
  sealed.flatMap(x => x);
} catch (e) {
  if (e instanceof TypeError) trace += "z";
}
checkEval(trace === "xs0m1d0m2d1yz", "true");


;__ce.end(undefined);
