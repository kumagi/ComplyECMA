/*---
description: jillclimb view_reflect::aliased_receivers_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(1), log = "";
var key = {
  toString: function() {
    log += "K";
    a.buffer.transfer();
    return "0";
  },
};
var d = {
  get value() {
    log += "D";
    return {
      valueOf: function() {
        log += "V";
        return 1;
      },
    };
  },
};
checkEval(!Reflect.defineProperty(a, key, d) && log === "KD", "true");


;__ce.end(undefined);
