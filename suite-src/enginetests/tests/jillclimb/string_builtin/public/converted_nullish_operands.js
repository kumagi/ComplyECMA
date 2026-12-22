/*---
description: jillclimb string_builtin::public::converted_nullish_operands
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var p = String.prototype, order = "";
var a = {
  toString() {
    order += "a";
    return null;
  },
};
var b = {
  toString() {
    order += "b";
    return undefined;
  },
};
var c = {
  get [Symbol.match]() {
    order += "m";
    return false;
  },
  toString() {
    order += "c";
    return null;
  },
};
var match = p.includes.call(a, c), effects = order;
var pieces = "xundefinedy".split(b);
var invalid = false;
try {
  p.normalize.call(a, b);
} catch (e) {
  invalid = e instanceof RangeError;
}
checkEval(match && effects === "amc" && invalid
  && p.normalize.call(b, undefined) === "undefined"
  && p.padEnd.call(a, 7, b) === "nullund"
  && p.padEnd.call(a, 7, undefined) === "null   "
  && p.split.call(b, undefined)[0] === "undefined"
  && pieces.length === 2 && pieces[0] === "x" && pieces[1] === "y"
  && p.replace.call(b, b, a) === "null"
  && p.replaceAll.call(a, c, function(s) {
    return s + "!";
  }) === "null!", "true");


;__ce.end(undefined);
