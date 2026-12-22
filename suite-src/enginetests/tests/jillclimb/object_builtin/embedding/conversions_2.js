/*---
description: jillclimb object_builtin::embedding::conversions_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
BigInt.prototype.toString = function() {
  throw 1;
};
let k = {}, n = -9007199254740993n, hint;
k[Symbol.toPrimitive] = function(h) {
  hint = h;
  return n;
};
let target = {};
Object.defineProperty(target, k, { value: 7 });
checkEval(hint === "string" && Object.hasOwn(target, n)
  && target["-9007199254740993"] === 7, "true");


;__ce.end(undefined);
