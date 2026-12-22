/*---
description: jillclimb json_builtin::embedding::throw_and_retry
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const sentinel = {};
try {
  JSON.stringify([0], function(k, v) {
    if (k === "0")
      JSON.parse("1", function() {
        throw sentinel;
      });
    return v;
  });
  throw 99;
} catch (e) {
  if (e !== sentinel) throw 98;
}
checkEval(JSON.stringify(JSON.parse("[1]"), function(k, v) {
  return v;
}) === "[1]", "true");


;__ce.end(undefined);
