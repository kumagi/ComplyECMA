/*---
description: jillclimb typed_factory::construct_iterable
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "", src = {};
src[Symbol.iterator] = function() {
  if (this !== src) throw 11;
  let k = 0;
  return {
    get next() {
      log += "n";
      return function() {
        log += "s";
        if (k++ === 2) return { done: true };
        return {
          value: {
            valueOf() {
              log += "v";
              return k;
            },
          },
        };
      };
    },
    return() {
      log += "r";
      throw 12;
    },
  };
};
let a = new Uint8Array(src);
checkEval(log === "nsssvv" && a.length === 2 && a[0] === 3 && a[1] === 3, "true");


;__ce.end(undefined);
