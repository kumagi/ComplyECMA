/*---
description: jillclimb error_builtin::script::integer_formatting
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
BigInt.prototype.toString = function() {
  throw "wrong function";
};
const value = BigInt("9007199254740993");
const e = Error(value);
e.name = value;
checkEval(e.message === "9007199254740993"
  && String(e) === "9007199254740993: 9007199254740993", "true");


;__ce.end(undefined);
