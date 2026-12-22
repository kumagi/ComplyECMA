/*---
description: jillclimb math_sum::public::compare_by_sum
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let throws = true;
const marker = {};
function cmp(x, y) {
  const iter = {
    i: 0,
    next: function() {
      if (++this.i === 1) return { value: 1e308 };
      if (this.i === 2)
        return {
          get value() {
            return [6, 3].sort(function(a, b) {
              if (throws) throw marker;
              return a - b;
            })[0] * (x - y);
          },
        };
      if (this.i === 3) return { value: -1e308 };
      return { done: true };
    },
  };
  iter[Symbol.iterator] = function() {
    return this;
  };
  return Math.sumPrecise(iter);
}
const ary = [3, 1, 2];
try {
  ary.sort(cmp);
  throw -1;
} catch (e) {
  if (e !== marker || ary[0] !== 3) throw -2;
}
throws = false;
ary.sort(cmp);
checkEval(ary[0] === 1 && ary[1] === 2 && ary[2] === 3, "true");


;__ce.end(undefined);
