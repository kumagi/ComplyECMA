/*---
description: jillclimb string_builtin::public::intercepted_locale_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = "";
var list = Object.create(new Proxy(
  {},
  {
    has: function(target, key) {
      log += "h" + key;
      if (key === "1") Object.defineProperty(list, key, { value: "tr" });
      return key !== "0";
    },
    get: function(target, key, receiver) {
      if (receiver !== list) throw 1;
      log += "g" + key;
      if (key === "length") return 3;
      if (key === "2") return "en";
      throw 2;
    },
  },
));
Reflect.has = Reflect.get = function() {
  throw 3;
};
checkEval("I".toLocaleLowerCase(list) === "ı" && log === "glengthh0h1h2g2", "true");


;__ce.end(undefined);
