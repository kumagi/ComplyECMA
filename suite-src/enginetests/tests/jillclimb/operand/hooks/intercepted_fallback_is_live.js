/*---
description: jillclimb operand::hooks::intercepted_fallback_is_live
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "";
const input = Object.create(new Proxy(
  {},
  {
    get(t, k, r) {
      if (r !== input) throw 1;
      if (k === Symbol.toPrimitive) {
        log += "h";
        return null;
      }
      if (k !== "valueOf") throw 2;
      log += "v";
      return function() {
        if (this !== input) throw 3;
        log += "1";
        Object.defineProperty(this, "toString", {
          value: function() {
            if (this !== input) throw 4;
            log += "2";
            return "9";
          },
        });
        return this;
      };
    },
  },
));
checkEval(+input === 9 && log === "hv12", "true");


;__ce.end(undefined);
