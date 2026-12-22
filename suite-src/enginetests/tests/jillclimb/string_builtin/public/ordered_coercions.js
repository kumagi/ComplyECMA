/*---
description: jillclimb string_builtin::public::ordered_coercions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = "";
var subject = {};
subject[Symbol.toPrimitive] = function(h) {
  log += h;
  return "xyz";
};
var needle = {};
Object.defineProperty(needle, Symbol.match, {
  get: function() {
    log += "match";
    return false;
  },
});
needle[Symbol.toPrimitive] = function(h) {
  log += h;
  return "y";
};
var offset = {};
offset[Symbol.toPrimitive] = function(h) {
  log += h;
  return 1;
};
checkEval(String.prototype.startsWith.call(subject, needle, offset)
  && log === "stringmatchstringnumber", "true");


;__ce.end(undefined);
