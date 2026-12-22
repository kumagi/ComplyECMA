/*---
description: jillclimb object_builtin::embedding::property_order_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = "", later = {}, sym = Symbol();
let o = Object.create({
  set x(v) {
    trace += "S";
    later[sym] = v;
  },
});
let source = {
  get x() {
    trace += "G";
    return 42;
  },
};
checkEval(Object.assign(o, source, null, later) === o && trace === "GS"
  && o[sym] === 42 && !Object.hasOwn(o, "x"), "true");


;__ce.end(undefined);
