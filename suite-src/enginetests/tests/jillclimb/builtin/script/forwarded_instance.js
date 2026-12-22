/*---
description: jillclimb builtin::script::forwarded_instance
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = "";
const reason = {};
const method = Function.prototype[Symbol.hasInstance];
function target() {}
const bound = target.bind(null);
Object.defineProperty(bound, Symbol.hasInstance, {
  get() {
    throw 99;
  },
});
Object.defineProperty(target, Symbol.hasInstance, {
  get() {
    trace += "g";
    return function(value) {
      if (this !== target) throw 98;
      trace += value;
      if (value === 2) throw reason;
      return value;
    };
  },
});
const one = method.call(bound, 1);
const zero = method.apply(bound, {
  get length() {
    trace += "l";
    return 1;
  },
  get 0() {
    trace += "i";
    return 0;
  },
});
let caught;
try {
  method.call(bound, 2);
} catch (e) {
  caught = e;
}
checkEval(one && !zero && caught === reason && trace === "g1lig0g2", "true");


;__ce.end(undefined);
