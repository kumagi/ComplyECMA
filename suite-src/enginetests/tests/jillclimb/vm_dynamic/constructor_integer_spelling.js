/*---
description: jillclimb vm_dynamic::constructor_integer_spelling
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
BigInt.prototype.toString = () => "wrong";
let body = {
  toString() {
    return 9876543210123456789n;
  },
};
checkEval(Function(body).toString()
  === "function anonymous(\n) {\n9876543210123456789\n}", "true");


;__ce.end(undefined);
