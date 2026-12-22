/*---
description: jillclimb view_reflect::own_element_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new BigInt64Array(1);
a[0] = -4n;
checkEval(Reflect.getOwnPropertyDescriptor(a, 0).value === -4n
  && Object.getOwnPropertyDescriptor(new BigUint64Array(a.buffer), 0).value
    === 18446744073709551612n, "true");


;__ce.end(undefined);
