/*---
description: jillclimb typed_transform::aliased_map_rechecks_bounds_after_conversion_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var b = new ArrayBuffer(4, { maxByteLength: 4 }),
  a = new Uint8Array(b, 1),
  o = {},
  log = "";
a[0] = 1;
a[1] = 2;
a.constructor = o;
o[Symbol.species] = function() {
  return a;
};
var r = a.map(function(x, i) {
  log += "m" + x;
  if (i === 1) b.resize(1);
  return {
    valueOf() {
      log += "v" + i;
      if (i === 2) b.resize(4);
      return 7 + i;
    },
  };
});
checkEval(r === a && r[1] === 0 && r[2] === 9 && log === "m1v0m2v1mundefinedv2", "true");


;__ce.end(undefined);
