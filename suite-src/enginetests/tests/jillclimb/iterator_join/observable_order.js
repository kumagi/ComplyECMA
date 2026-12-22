/*---
description: jillclimb iterator_join::observable_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "", n = 0, marker = {};
const op = Iterator.prototype.join;
const separator = {
  [Symbol.toPrimitive](hint) {
    log += hint;
    return "/";
  },
};
const source = new Proxy(
  {},
  {
    get(t, k, r) {
      if (k !== "next" || r !== source) throw marker;
      log += "N";
      return function() {
        if (this !== source || arguments.length) throw marker;
        let i = ++n;
        return {
          get done() {
            log += "D";
            return i > 2;
          },
          get value() {
            if (i > 2) throw marker;
            log += "V";
            return {
              toString() {
                log += "T";
                return i;
              },
            };
          },
        };
      };
    },
  },
);
checkEval(op.call(source, separator) === "1/2" && log === "stringNDVTDVTD", "true");


;__ce.end(undefined);
