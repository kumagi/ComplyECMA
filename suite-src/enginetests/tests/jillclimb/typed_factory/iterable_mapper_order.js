/*---
description: jillclimb typed_factory::iterable_mapper_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "", context = {}, src = {};
src[Symbol.iterator] = function() {
  let k = 0;
  return {
    next() {
      log += "n";
      return { done: k === 2, value: k++ };
    },
  };
};
function C(n) {
  log += "c" + n;
  return new BigInt64Array(n + 1);
}
function map(value, i) {
  if (this !== context || arguments.length !== 2 || i !== value) throw 3;
  log += "m" + i;
  return {
    valueOf() {
      log += "v";
      return -1n;
    },
  };
}
let r = Uint8Array.from.call(C, src, map, context);
checkEval(log === "nnnc2m0vm1v" && r.length === 3 && r[0] === -1n && r[1] === -1n
  && r[2] === 0n, "true");


;__ce.end(undefined);
