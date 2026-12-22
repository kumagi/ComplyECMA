/*---
description: jillclimb buffer_builtin::script::nested_mutation_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new SharedArrayBuffer(1, { maxByteLength: 5 }), n = 0;
try {
  b.grow({
    valueOf: function() {
      b.grow(4);
      return 2;
    },
  });
} catch (e) {
  if (e instanceof RangeError) n++;
}
try {
  ArrayBuffer.prototype.transfer.call(b, {
    valueOf: function() {
      throw 8;
    },
  });
} catch (e) {
  if (e instanceof TypeError) n++;
}
checkEval(n === 2 && b.byteLength === 4, "true");


;__ce.end(undefined);
