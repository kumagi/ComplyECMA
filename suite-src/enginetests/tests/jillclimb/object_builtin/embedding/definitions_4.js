/*---
description: jillclimb object_builtin::embedding::definitions_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let seen = "",
  a = [0, 1, 2],
  len = {
    valueOf() {
      seen += "v";
      return 2;
    },
  };
Object.defineProperties(a, {
  length: { value: len },
  get done() {
    seen += "d";
    return { value: true };
  },
});
checkEval(seen === "dvv" && a.length === 2 && a.done && !(2 in a), "true");


;__ce.end(undefined);
