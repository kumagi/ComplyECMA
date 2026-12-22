/*---
description: jillclimb string_builtin::public::intercepted_raw_literals
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = "";
var data = Object.create(new Proxy(
  {},
  {
    has: function() {
      throw 1;
    },
    get: function(target, key, receiver) {
      if (receiver !== data) throw 2;
      log += key;
      if (key === "raw") return receiver;
      if (key === "length")
        return {
          valueOf: function() {
            log += "n";
            return 2;
          },
        };
      if (key === "0") return "x";
    },
  },
));
var separator = {
  toString: function() {
    log += "s";
    return "*";
  },
};
Reflect.get = function() {
  throw 3;
};
checkEval(String.raw(data, separator) === "x*undefined" && log === "rawlengthn0s1", "true");


;__ce.end(undefined);
