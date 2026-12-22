/*---
description: jillclimb error_builtin::script::cause_failures
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let failures = 0;
const reason = {};
const list = {
  get [Symbol.iterator]() {
    throw "early";
  },
};
const fail = () => {
  throw reason;
};
for (const traps of [{ has: fail }, { has: () => true, get: fail }]) {
  try {
    new AggregateError(list, "message", new Proxy({}, traps));
  } catch (e) {
    if (e === reason) ++failures;
  }
}
checkEval(failures === 2, "true");


;__ce.end(undefined);
