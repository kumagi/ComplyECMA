/*---
description: jillclimb typed_arguments::replacement_9
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array([1]), err;
try {
  a.with(999, {
    valueOf: function() {
      throw 17;
    },
  });
} catch (e) {
  err = e;
}
checkEval(err === 17, "true");


;__ce.end(undefined);
