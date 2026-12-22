/*---
description: jillclimb array_join::public::live_join_getter
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const convert = Array.prototype.toString;
const result = {};
let log = "";
const obj = {
  get join() {
    log += "g";
    if (log === "g")
      return function() {
        if (this !== obj || arguments.length !== 0) throw 1;
        log += "j";
        return result;
      };
    return 0;
  },
  get [Symbol.toStringTag]() {
    log += "t";
    return "Custom";
  },
};
checkEval(convert.call(obj) === result && convert.call(obj) === "[object Custom]"
  && log === "gjgt", "true");


;__ce.end(undefined);
