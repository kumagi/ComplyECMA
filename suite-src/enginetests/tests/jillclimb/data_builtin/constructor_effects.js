/*---
description: jillclimb data_builtin::constructor_effects
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(2, { maxByteLength: 8 }), n = 0;
try {
  new DataView(b, 1, {
    valueOf: function() {
      b.resize(4);
      return 2;
    },
  });
} catch (e) {
  if (e instanceof RangeError) n++;
}
var a = new DataView(b, {
  valueOf: function() {
    b.resize(8);
    return 7;
  },
}, 1);
try {
  new DataView(b, 0, {
    valueOf: function() {
      b.transfer();
      return 1;
    },
  });
} catch (e) {
  if (e instanceof TypeError) n++;
}
try {
  new DataView(b, {
    valueOf: function() {
      return -1;
    },
  });
} catch (e) {
  if (e instanceof RangeError) n++;
}
checkEval(n === 3 && a.buffer === b, "true");


;__ce.end(undefined);
