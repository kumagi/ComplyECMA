/*---
description: jillclimb object_environment::layered_setters
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = 0, id = Symbol("p"), obj, proto, count = 128;
let key = {
  toString() {
    return "722131";
  },
};
function invoke() {
  with (obj) { x = 1; }
}
let sink = {
  get 722131() {
    return this[id];
  },
  set 722131(t) {
    this[id] = t;
    log++;
    if (log < count) invoke();
  },
};
proto = {
  set x(v) {
    if (this !== obj) throw 1;
    sink[key] = log + v;
  },
};
obj = new Proxy(Object.create(proto), {});
invoke();
checkEval(log === count && sink[key] === count && sink[id] === count, "true");


;__ce.end(undefined);
