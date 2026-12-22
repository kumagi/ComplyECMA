/*---
description: jillclimb array_from::public::indexed_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = 0,
  obj = { 0: 3 },
  size = {
    valueOf() {
      trace = 1;
      return 2.9;
    },
  };
obj.length = size;
obj[Symbol.iterator] = null;
let proto = {
    set 0(v) {
      throw 17;
    },
  },
  n;
function C(k) {
  trace = trace * 10 + 2;
  n = k;
  obj.length = 0;
  return Object.create(proto);
}
let a = Array.from.call(C, obj, function(v, i) {
  trace = trace * 10 + i + 3;
  obj[1] = 9;
  return v + i;
});
checkEval(n === 2 && a.length === 2 && a[0] === 3 && a[1] === 10 && trace === 1234, "true");


;__ce.end(undefined);
