/*---
description: jillclimb error_builtin::script::getter_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "";
const reason = {};
const obj = {
  get name() {
    log += "n";
    return {
      toString() {
        log += "c";
        return "kind";
      },
    };
  },
  get message() {
    log += "m";
    throw reason;
  },
};
let caught;
try {
  Error.prototype.toString.call(obj);
} catch (e) {
  caught = e;
}
checkEval(log === "ncm" && caught === reason, "true");


;__ce.end(undefined);
