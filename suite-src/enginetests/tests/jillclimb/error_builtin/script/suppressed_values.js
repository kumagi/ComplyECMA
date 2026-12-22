/*---
description: jillclimb error_builtin::script::suppressed_values
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const current = {};
const unused = new Proxy(
  { cause: null },
  {
    has() {
      throw 1;
    },
    get() {
      throw 2;
    },
  },
);
const e = SuppressedError(current, current, true, unused);
checkEval(e.error === current && e.suppressed === current
  && e.toString() === "SuppressedError: true"
  && Error.isError(e) && !Object.hasOwn(e, "cause"), "true");


;__ce.end(undefined);
