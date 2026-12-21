/*---
description: rhino harmony/typed-array-reverse.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
var types = [Int8Array, Uint8Array, Int16Array, Uint16Array,
             Int32Array, Uint32Array, Uint8ClampedArray, Float32Array,
             Float64Array];

for (var t = 0; t < types.length; t++) {
  var type = types[t];
  var arr = new type([1, 2, 3]);

  var reversed = arr.reverse();
  assertEquals(arr, reversed);
  assertEquals(3, reversed.length);
  assertEquals("3,2,1", reversed.toString());
}

"success";
;__ce.end(undefined);
