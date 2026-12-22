/*---
description: jillclimb policy::integration::storage::execution_storage_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let buf = new ArrayBuffer(16);
let view = new DataView(buf);
view.setBigInt64(0, -123456789123n);
checkEval(view.getBigInt64(0) === -123456789123n, "true");


;__ce.end(undefined);
