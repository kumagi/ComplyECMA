/*---
description: jillclimb object_environment::inherited_exclusions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "",
  x = 1,
  inner = Object.create({
    get [Symbol.unscopables]() {
      log += this === inner ? "u" : "!";
      return Object.create({
        get x() {
          log += "b";
          return "yes";
        },
      });
    },
    get x() {
      throw 0;
    },
  });
let result;
with ({ x: 2 }) with (inner) result = x;
checkEval(log === "ub" && result === 2 && x === 1, "true");


;__ce.end(undefined);
