/*---
description: jillclimb vm_dynamic::constructor_conversion_failures
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let called = 0;
let body = {
  toString() {
    called++;
    return "0";
  },
};
let first = {
  toString() {
    throw 42;
  },
};
let caught = false;
try {
  Function(first, body);
} catch (e) {
  caught = e === 42;
}
try {
  Function(Symbol(), body);
} catch (e) {
  called += 20;
}
checkEval(caught && called === 20, "true");


;__ce.end(undefined);
