/*---
description: jillclimb symbol_builtin::embedding::discarded_registry_lookup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = "";
const key = {
  [Symbol.toPrimitive](hint) {
    trace += hint;
    return Symbol.iterator;
  },
};
try {
  Symbol.for(key);
} catch (error) {
  if (error instanceof TypeError) trace += "!";
}
checkEval(trace === "string!", "true");


;__ce.end(undefined);
