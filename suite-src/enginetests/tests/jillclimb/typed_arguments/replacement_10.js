/*---
description: jillclimb typed_arguments::replacement_10
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Int16Array([1]), r;
try {
  a.with(0, {
    valueOf: function() {
      a.buffer.transfer();
      return 2;
    },
  });
} catch (e) {
  r = e;
}
checkEval(r instanceof RangeError, "true");


;__ce.end(undefined);
