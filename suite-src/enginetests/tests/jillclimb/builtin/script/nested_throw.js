/*---
description: jillclimb builtin::script::nested_throw
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const reason = {};
const source = {
  toString() {
    throw reason;
  },
};
let count = 0, caught;
function visit(entry) {
  count += 1;
  return decodeURI(entry);
}
try {
  Array.of(source, "next").forEach(visit);
} catch (e) {
  caught = e;
}
checkEval(caught === reason && count === 1, "true");


;__ce.end(undefined);
