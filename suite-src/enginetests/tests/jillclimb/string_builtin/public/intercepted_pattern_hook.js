/*---
description: jillclimb string_builtin::public::intercepted_pattern_hook
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const subject = {
    toString() {
      throw 1;
    },
  },
  replacement = {};
let log = "", hook;
const pattern = Object.create(new Proxy(
  {},
  {
    get(target, key, receiver) {
      if (receiver !== pattern) throw 2;
      if (key === Symbol.match) {
        log += "M";
        return true;
      }
      if (key === "flags") {
        log += "F";
        return {
          toString() {
            log += "S";
            hook = function(s, r) {
              if (this !== pattern || s !== subject || r !== replacement)
                throw 3;
              return replacement;
            };
            return "g";
          },
        };
      }
      if (key === Symbol.replace) {
        log += "R";
        return hook;
      }
      throw 4;
    },
  },
));
Reflect.get = function() {
  throw 5;
};
checkEval(String.prototype.replaceAll.call(subject, pattern, replacement) === replacement
  && log === "MFSR", "true");


;__ce.end(undefined);
