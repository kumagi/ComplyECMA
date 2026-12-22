/*---
description: jillclimb typed_transform::disappearing_elements_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Float32Array([4, 2]), log = "";
var r = a.filter(function(x, i) {
  log += x;
  if (!i) a.buffer.transfer();
  return true;
});
checkEval(log === "4undefined" && r.length === 2 && r[0] === 4 && Number.isNaN(r[1]), "true");


;__ce.end(undefined);
