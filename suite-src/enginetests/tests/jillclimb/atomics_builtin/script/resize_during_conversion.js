/*---
description: jillclimb atomics_builtin::script::resize_during_conversion
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(8, { maxByteLength: 16 });
var a = new Int32Array(b);
var trace = 0;
var result = Atomics.compareExchange(
  a,
  {
    valueOf: function() {
      trace = trace * 10 + 1;
      return 1;
    },
  },
  {
    valueOf: function() {
      trace = trace * 10 + 2;
      b.resize(4);
      return 0;
    },
  },
  {
    valueOf: function() {
      trace = trace * 10 + 3;
      b.resize(8);
      return 10;
    },
  },
);
var caught = false;
try {
  Atomics.load(a, {
    valueOf: function() {
      b.resize(16);
      return 2;
    },
  });
} catch (e) {
  caught = e instanceof RangeError;
}
checkEval(trace === 123 && result === 0 && Atomics.load(a, 1) === 10 && caught, "true");


;__ce.end(undefined);
