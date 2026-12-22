/*---
description: jillclimb string_builtin::public::hooks_precede_coercion
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var pattern = {}, value = {};
value.toString = function() {
  throw 0;
};
pattern[Symbol.split] = function(s, limit) {
  if (this === pattern && s === value && limit === value) return value;
};
pattern[Symbol.replace] = function(s, replacement) {
  if (this === pattern && s === value) throw replacement;
};
var result = String.prototype.split.call(value, pattern, value);
var caught;
try {
  String.prototype.replace.call(value, pattern, result);
} catch (e) {
  caught = e;
}
checkEval(result === value && caught === result, "true");


;__ce.end(undefined);
