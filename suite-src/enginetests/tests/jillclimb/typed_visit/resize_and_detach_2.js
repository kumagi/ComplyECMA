/*---
description: jillclimb typed_visit::resize_and_detach_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array([3, 1]);
var detached = false;
var i = a.findIndex(function(v) {
  if (v === 3) a.buffer.transfer();
  return v === undefined;
});
try {
  a.every(function() {
    return true;
  });
} catch (e) {
  detached = e instanceof TypeError;
}
checkEval(i === 1 && detached, "true");


;__ce.end(undefined);
