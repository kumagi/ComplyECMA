/*---
description: jillclimb data_builtin::invalid_view_precedes_invalid_span
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const b = new ArrayBuffer(2, { maxByteLength: 2 }), d = new DataView(b, 0, 2);
d.setFloat16(0, 1);
let n = 0;
if (d.getFloat16(0) === 1) n++;
try {
  d.setFloat16(1, {
    valueOf() {
      b.resize(0);
      return 0;
    },
  });
} catch (e) {
  if (e instanceof TypeError) n++;
}
try {
  d.getFloat16(1);
} catch (e) {
  if (e instanceof TypeError) n++;
}
b.resize(2);
try {
  d.getFloat16(1);
} catch (e) {
  if (e instanceof RangeError) n++;
}
checkEval(n === 4, "true");


;__ce.end(undefined);
