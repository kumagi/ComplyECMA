/*---
description: jillclimb method::script::static_publication
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let saved, error;
try {
  class C {
    static x = 1;
    static x() {}
    static {
      saved = this;
    }
    static y = missing;
    static z = 3;
    static self() {
      return C;
    }
  }
} catch (e) {
  error = e.name;
}
checkEval(error === "ReferenceError" && saved.self() === saved
  && saved.x === 1 && saved.y === undefined && saved.z === undefined, "true");


;__ce.end(undefined);
