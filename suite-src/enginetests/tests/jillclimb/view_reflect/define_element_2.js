/*---
description: jillclimb view_reflect::define_element_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(0, { maxByteLength: 2 });
var a = new Uint8Array(b);
var k = {
  toString: function() {
    b.resize(1);
    return "1";
  },
};
var d = {
  get value() {
    b.resize(2);
    return {
      valueOf: function() {
        return 259;
      },
    };
  },
};
checkEval(Object.defineProperty(a, k, d) === a && a[1] === 3, "true");


;__ce.end(undefined);
