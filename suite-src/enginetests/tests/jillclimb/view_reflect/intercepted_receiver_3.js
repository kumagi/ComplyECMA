/*---
description: jillclimb view_reflect::intercepted_receiver_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var t = new Uint8Array([7]),
  v = {
    valueOf() {
      throw 1;
    },
  },
  log = "";
var r = new Proxy(
  {},
  {
    getOwnPropertyDescriptor() {
      log += "g";
      return {
        configurable: true,
        set: function() {
          throw 2;
        },
      };
    },
    defineProperty() {
      throw 3;
    },
  },
);
checkEval(!Reflect.set(t, 0, v, r) && log === "g" && t[0] === 7, "true");


;__ce.end(undefined);
