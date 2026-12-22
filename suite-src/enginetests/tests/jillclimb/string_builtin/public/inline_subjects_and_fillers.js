/*---
description: jillclimb string_builtin::public::inline_subjects_and_fillers
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = "", a = {}, b = {}, c = {};
a[Symbol.toPrimitive] = function(h) {
  log += h;
  return 32.5;
};
b[Symbol.toPrimitive] = function(h) {
  log += h;
  return 7;
};
c[Symbol.toPrimitive] = function(h) {
  log += h;
  return 12;
};
var p = String.prototype;
var long = p.padEnd.call(a, b, c);
var short = p.padStart.call(a, 3, c);
var none = {
  toString: function() {
    return undefined;
  },
};
checkEval(long === "32.5121" && short === "32.5" && log === "stringnumberstringstring"
  && p[Symbol.iterator].call(true).next().value === "t"
  && p.substring.call(156.5, 1, 3) === "56"
  && p.trim.call(none) === "undefined"
  && p.padStart.call(false, 8, none) === "undfalse", "true");


;__ce.end(undefined);
