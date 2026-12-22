/*---
description: jillclimb error_builtin::script::captured_constructor
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const Original = TypeError;
const reason = {};
TypeError = function() {
  throw 0;
};
const e = new Original(42, { cause: reason });
checkEval(Error.isError(e) && !Error.isError(Original.prototype)
  && e.cause === reason && Object.getPrototypeOf(e) === Original.prototype
  && String(e) === "TypeError: 42", "true");


;__ce.end(undefined);
