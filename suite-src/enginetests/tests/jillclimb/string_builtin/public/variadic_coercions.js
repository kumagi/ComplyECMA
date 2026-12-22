/*---
description: jillclimb string_builtin::public::variadic_coercions
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = "";
var first = {};
first[Symbol.toPrimitive] = function(h) {
  log += h;
  if (h === "string") return null;
  return 0xd800;
};
var last = {};
last[Symbol.toPrimitive] = function(h) {
  log += "!";
  return 90;
};
var p = String.fromCodePoint(first, 0x1f600);
var q = String.fromCharCode(first, -1, last);
var r = String.prototype.concat.call(first, ": ", last);
var range = false;
try {
  String.fromCodePoint(-1, last);
} catch (e) {
  range = e instanceof RangeError;
}
checkEval(range && p === "\ud800😀" && q === "\ud800\uffffZ"
  && r === "null: 90" && log === "numbernumber!string!", "true");


;__ce.end(undefined);
