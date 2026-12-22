/*---
description: jillclimb data_builtin::numeric_order_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var d = new DataView(new ArrayBuffer(9));
d.setBigInt64(
  { valueOf: () => 1 },
  { valueOf: () => "-18446744073709551617" },
  true,
);
checkEval(d.getBigInt64(1, true) === -1n && d.getBigUint64(1) === 18446744073709551615n, "true");


;__ce.end(undefined);
