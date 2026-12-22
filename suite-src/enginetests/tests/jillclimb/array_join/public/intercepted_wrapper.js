/*---
description: jillclimb array_join::public::intercepted_wrapper
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const proto = new Proxy(
  {},
  {
    get(t, k, r) {
      if (k !== "join") throw 1;
      return function() {
        "use strict";
        return this === r && this.valueOf() === true;
      };
    },
  },
);
Object.setPrototypeOf(Boolean.prototype, proto);
checkEval(Array.prototype.toString.call(true), "true");


;__ce.end(undefined);
