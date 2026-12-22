/*---
description: jillclimb operand::hooks::intercepted_conversion_and_membership
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const sym = Symbol();
let log = "";
const source = new Proxy(
  {},
  {
    get(t, k, r) {
      if (r !== child || k !== Symbol.toPrimitive) throw 10;
      return function(hint) {
        if (this !== child) throw 11;
        log += hint;
        return hint === "string" ? sym : 7;
      };
    },
  },
);
const child = Object.create(source);
const handler = {
  has(t, k) {
    if (this !== handler) throw 12;
    if (k === sym) {
      log += "s";
      return {};
    }
    if (k === "9007199254740993") {
      log += "b";
      return 0;
    }
    throw 13;
  },
};
const target = Object.create(new Proxy({}, handler));
Reflect.get = Reflect.has = function() {
  throw 14;
};
BigInt.prototype.toString = function() {
  throw 15;
};
checkEval(-child === -7 && child + 1 === 8 && (child in target)
  && !(9007199254740993n in target) && log === "numberdefaultstringsb", "true");


;__ce.end(undefined);
