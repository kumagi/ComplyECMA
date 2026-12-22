/*---
description: jillclimb uri_builtin::globals::integer_and_object_inputs
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const n = -9007199254740993n;
const s = "-9007199254740993";
BigInt.prototype.toString = function() {
  throw 1;
};
let seen = "";
const obj = {};
obj[Symbol.toPrimitive] = function(hint) {
  if (this !== obj) throw 2;
  seen += hint;
  return n;
};
checkEval(encodeURI(n) === s && encodeURIComponent(obj) === s
  && decodeURI(n) === s && decodeURIComponent(n) === s
  && escape(n) === s && unescape(n) === s && seen === "string", "true");


;__ce.end(undefined);
