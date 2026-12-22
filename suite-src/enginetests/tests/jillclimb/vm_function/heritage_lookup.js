/*---
description: jillclimb vm_function::heritage_lookup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "", proto = {};
let Parent = (function() {}).bind(null);
Object.defineProperty(Parent, "prototype", {
  get() {
    log += "p";
    return proto;
  },
});
class C extends (log += "h", Parent) {
  [log += "k"]() {}
  static done = (log += "f");
}
let bad = () => {}, error = false;
Object.defineProperty(bad, "prototype", {
  get() {
    log += "!";
  },
});
try {
  class D extends bad {
    [log += "!"]() {}
  }
} catch (e) {
  error = e.name === "TypeError";
}
checkEval(error && C.done === "hpkf" && log === "hpkf"
  && Object.getPrototypeOf(C.prototype) === proto, "true");


;__ce.end(undefined);
