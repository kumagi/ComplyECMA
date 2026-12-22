/*---
description: jillclimb string_builtin::public::guest_conversion_depth
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var depth = 0, object = {};
object.toString = function() {
  depth++;
  if (depth < 1536) return String(object);
  return "done";
};
var value;
try {
  value = String(object);
} catch (e) {
  value = "caught";
}
checkEval(value === "done" && depth === 1536, "true");


;__ce.end(undefined);
