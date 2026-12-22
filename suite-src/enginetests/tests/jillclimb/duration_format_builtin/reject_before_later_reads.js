/*---
description: jillclimb duration_format_builtin::reject_before_later_reads
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let reads = 0;
const bad = new Proxy(
  {},
  {
    get() {
      ++reads;
      throw 1;
    },
  },
);
function rejects(C, f) {
  try {
    f();
  } catch (e) {
    return e instanceof C;
  }
  return false;
}
checkEval(rejects(TypeError, () => Intl.DurationFormat.prototype.format.call(null, bad))
  && rejects(
    TypeError,
    () => Temporal.Duration.prototype.toLocaleString.call({}, bad),
  )
  && rejects(RangeError, () => new Intl.DurationFormat("en", {
    localeMatcher: "invalid",
    get numberingSystem() {
      return bad.x;
    },
  }))
  && rejects(RangeError, () => new Intl.DurationFormat("en", {
    numberingSystem: "ab",
    get style() {
      return bad.x;
    },
  })) && reads === 0, "true");


;__ce.end(undefined);
