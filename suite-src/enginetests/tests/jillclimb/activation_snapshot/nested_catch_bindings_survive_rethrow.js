/*---
description: jillclimb activation_snapshot::nested_catch_bindings_survive_rethrow
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const first = {}, second = {};
function* nested() {
  try {
    try {
      yield first;
    } catch (reason) {
      yield () => reason;
      throw reason;
    } finally {
      yield "cleanup";
    }
  } catch (reason) {
    yield next => {
      const old = reason;
      reason = next;
      return old;
    };
    return reason;
  }
}
const g = nested();
const start = g.next();
checkEval(!start.done && start.value === first, "true");


;__ce.end(undefined);
