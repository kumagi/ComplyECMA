/*---
description: jillclimb array_flat::mapped_child_intercepts_reads
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = "";
const receiver = {}, root = [7];
const child = new Proxy([], {
  has(t, k) {
    trace += "h" + k;
    t[k] = 8;
    return k !== "1";
  },
  get(t, k, r) {
    trace += "g" + k;
    if (r !== child) throw 1;
    if (k === "length")
      return {
        valueOf() {
          trace += "l";
          return 3;
        },
      };
    return k === "0" ? t[k] : undefined;
  },
});
Reflect.has = Reflect.get = function() {
  throw 2;
};
const result = root.flatMap(function(x, i, a) {
  if (x !== 7 || i !== 0 || a !== root || this !== receiver) throw 3;
  trace += "m";
  return child;
}, receiver);
checkEval(trace === "mglengthlh0g0h1h2g2" && result.length === 2
  && result[0] === 8 && (1 in result) && result[1] === undefined, "true");


;__ce.end(undefined);
