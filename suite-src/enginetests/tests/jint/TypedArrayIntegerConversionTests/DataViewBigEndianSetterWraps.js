/*---
description: jint TypedArrayIntegerConversionTests::DataViewBigEndianSetterWraps
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const dv = new DataView(new ArrayBuffer(4));
dv.setInt32(0, 1e20);
checkEval(dv.getInt32(0) + ',' + dv.getUint8(0), "1661992960,99");

;__ce.end(undefined);
