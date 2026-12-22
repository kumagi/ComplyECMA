/*---
description: jillclimb vm_forward::spread_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let n = 0;
const o = {
  get f() {
    n = 1;
    return function(a, b, c) {
      if (this !== o || a !== 2 || b !== 3 || c !== 4) throw 1;
      return n;
    };
  },
};
const it = {};
it[Symbol.iterator] = function() {
  n = n * 10 + 3;
  let i = 0;
  return {
    get next() {
      n = n * 10 + 4;
      return function() {
        n = n * 10 + 5;
        if (i++)
          return {
            done: true,
            get value() {
              throw 2;
            },
          };
        return {
          get value() {
            n = n * 10 + 6;
            return 3;
          },
        };
      };
    },
  };
};
checkEval((o.f)((n = n * 10 + 2, 2), ...it, (n = n * 10 + 7, 4)), "12345657");


;__ce.end(undefined);
