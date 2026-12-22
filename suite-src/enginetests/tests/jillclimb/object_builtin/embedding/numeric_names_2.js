/*---
description: jillclimb object_builtin::embedding::numeric_names_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let letters = "a".repeat(500),
  key = {
    [Symbol.toPrimitive]() {
      return 468;
    },
  };
checkEval(Object.hasOwn(letters, key)
  && Object.getOwnPropertyDescriptor(letters, key).value === "a"
  && letters.propertyIsEnumerable(key), "true");


;__ce.end(undefined);
