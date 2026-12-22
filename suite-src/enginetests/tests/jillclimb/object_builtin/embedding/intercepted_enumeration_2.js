/*---
description: jillclimb object_builtin::embedding::intercepted_enumeration_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let log = "",
  inner = new Proxy(
    { x: 2 },
    {
      ownKeys() {
        log += "i";
        return ["x"];
      },
    },
  );
let outer = new Proxy(inner, {
  ownKeys() {
    log += "o";
    return ["y", "x"];
  },
});
checkEval(Object.values(outer)[0] === 2 && log === "oi", "true");


;__ce.end(undefined);
