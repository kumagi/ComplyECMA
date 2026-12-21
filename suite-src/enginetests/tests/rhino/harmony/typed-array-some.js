/*---
description: rhino harmony/typed-array-some.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
var types = [Int8Array, Uint8Array, Int16Array, Uint16Array,
    Int32Array, Uint32Array, Uint8ClampedArray, Float32Array,
    Float64Array];

for (var t = 0; t < types.length; t++) {
    var type = types[t];
       
    var empty = new type();
    assertFalse(empty.some(() => false));
    
    var arr = new type([1, 2, 3]);
    assertTrue(arr.some(n => n > 1));
    assertFalse(arr.some(n => n > 4));
}
 
"success";
;__ce.end(undefined);
