/*---
description: jillclimb string_builtin::public::protected_integer_formatter
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var integer = 18446744073709551617n;
var digits = "18446744073709551617";
BigInt.prototype.toString = function() {
  throw 9;
};
var object = {};
object[Symbol.toPrimitive] = function(h) {
  return integer;
};
checkEval(String(object) === digits
  && "".concat(integer, object) === digits + digits
  && String.raw({ raw: [integer, "!"] }, object) === digits + digits + "!"
  && "xx".replaceAll("x", function() {
    return object;
  }) === digits + digits, "true");


;__ce.end(undefined);
