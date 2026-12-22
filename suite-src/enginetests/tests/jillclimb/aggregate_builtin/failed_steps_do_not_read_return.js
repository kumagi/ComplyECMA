/*---
description: jillclimb aggregate_builtin::failed_steps_do_not_read_return
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const marker = {};
let caught = 0, reads = 0;
function fail() {
  throw marker;
}
for (const next of [
  fail,
  () => ({
    get done() {
      throw marker;
    },
  }),
  () => ({
    get value() {
      throw marker;
    },
  }),
]) {
  const iterator = {
    [Symbol.iterator]() {
      return this;
    },
    next,
    get return() {
      reads++;
      return fail;
    },
  };
  try {
    AggregateError(iterator);
  } catch (e) {
    if (e === marker) caught++;
  }
}
checkEval(caught === 3 && reads === 0, "true");


;__ce.end(undefined);
