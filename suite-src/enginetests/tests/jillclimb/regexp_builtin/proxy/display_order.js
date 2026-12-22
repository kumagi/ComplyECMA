/*---
description: jillclimb regexp_builtin::proxy::display_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = "";
const p = new Proxy(
  {},
  {
    get(t, k, r) {
      if (r !== p) throw 1;
      if (k === "source") {
        trace += "S";
        return {
          toString() {
            trace += "s";
            return "a/b";
          },
        };
      }
      if (k === "flags") {
        trace += "F";
        return {
          toString() {
            trace += "f";
            return "gi";
          },
        };
      }
      throw 2;
    },
  },
);
checkEval(RegExp.prototype.toString.call(p) === "/a/b/gi" && trace === "SsFf", "true");


;__ce.end(undefined);
