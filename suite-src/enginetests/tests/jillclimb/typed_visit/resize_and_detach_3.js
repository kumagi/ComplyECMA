/*---
description: jillclimb typed_visit::resize_and_detach_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(2, { maxByteLength: 3 });
var a = new Uint8Array(b, 0, 2);
b.resize(1);
var n = 0;
try {
  a.some(function() {
    throw 7;
  });
} catch (e) {
  if (e instanceof TypeError) n++;
}
try {
  a.find.call([1], function() {
    return true;
  });
} catch (e) {
  if (e instanceof TypeError) n++;
}
checkEval(n === 2, "true");


;__ce.end(undefined);
