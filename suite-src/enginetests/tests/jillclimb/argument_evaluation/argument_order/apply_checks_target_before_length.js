/*---
description: jillclimb argument_evaluation::argument_order::apply_checks_target_before_length
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let reads = 0;
const list = {
  get length() {
    ++reads;
    throw new URIError();
  },
};
function rejected(call, target, kind, expected) {
  const before = reads;
  try {
    call(target);
  } catch (e) {
    return e instanceof kind && reads - before === expected;
  }
  return false;
}
const direct = f => Function.prototype.apply.call(f, null, list);
const reflect = f => Reflect.apply(f, null, list);
function callable() {
  throw new Error();
}
checkEval(rejected(direct, 0, TypeError, 0)
  && rejected(reflect, 0, TypeError, 0)
  && rejected(direct, callable, URIError, 1)
  && rejected(reflect, callable, URIError, 1), "true");


;__ce.end(undefined);
