/*---
description: jillclimb method::super::class_initializer_isolation
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "", prior = 1;
for (let key of ["next", "tail", "value"]) {
  Object.defineProperty(Object.prototype, key, {
    __proto__: null,
    get() {
      throw 3;
    },
    set() {
      throw 4;
    },
  });
}
try {
  prior = class {
    static x = 5;
    static {
      log += this.x;
      throw 2;
    }
    static y = (log += "bad");
  };
} catch (e) {
  log += e;
}
checkEval(log === "52" && prior === 1, "true");


;__ce.end(undefined);
