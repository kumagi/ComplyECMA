/*---
description: jillclimb typed_factory::constructor_prototype_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "", proto = {};
let C = new Proxy(function() {}, {
  get(t, k) {
    if (k !== "prototype") throw k;
    log += "p";
    return proto;
  },
});
try {
  Reflect.construct(Uint8Array, [-1], C);
} catch (e) {
  if (e instanceof RangeError) log += "r";
}
let source = {
  get length() {
    log += "l";
    return 1;
  },
  0: 8,
};
let r = Reflect.construct(Uint8Array, [source], C);
checkEval(Object.getPrototypeOf(r) === proto && r[0] === 8 && log === "rpl", "true");


;__ce.end(undefined);
