/*---
description: jillclimb date_builtin::embedding::date_property_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = "", obj;
const proto = {
  toJSON: Date.prototype.toJSON,
  valueOf() {
    trace += "V";
    return 0;
  },
  get toISOString() {
    if (this !== obj) throw 1;
    trace += "G";
    return function() {
      if (this !== obj || arguments.length !== 0) throw 2;
      trace += "I";
      return Date.prototype.getTime.call(this);
    };
  },
};
const ctor = Date.bind(null);
Object.defineProperty(ctor, "prototype", {
  get() {
    trace += "P";
    return proto;
  },
});
const input = {
  valueOf() {
    trace += "A";
    return 42;
  },
};
obj = Reflect.construct(Date, [input], ctor);
checkEval(JSON.stringify(obj) === "42" && trace === "APVGI", "true");


;__ce.end(undefined);
