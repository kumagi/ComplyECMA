/*---
description: jillclimb object_builtin::embedding::iterable_consumers_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let reason = {}, seen, closed = 0;
let seq = {
  next() {
    return { value: 1 };
  },
  return() {
    closed += 1;
    throw 2;
  },
};
seq[Symbol.iterator] = function() {
  return this;
};
try {
  Object.groupBy(seq, function() {
    throw reason;
  });
} catch (e) {
  seen = e;
}
checkEval(seen === reason && closed === 1, "true");


;__ce.end(undefined);
