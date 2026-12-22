/*---
description: jillclimb reflect_builtin::embedding::property_effects_10
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let id = 9007199254740993n;
let o = {};
BigInt.prototype.toString = function() {
  throw 7;
};
let k = {
  toString() {
    return id;
  },
};
checkEval(Reflect.set(o, k, 99) && o["9007199254740993"] === 99 && Reflect.has(o, id), "true");


;__ce.end(undefined);
