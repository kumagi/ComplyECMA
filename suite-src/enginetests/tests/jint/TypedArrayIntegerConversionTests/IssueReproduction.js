/*---
description: jint TypedArrayIntegerConversionTests::IssueReproduction
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = new Int32Array(1);
a[0] = 1e20;
const u = new Uint8Array(1);
u[0] = 1e20;
const dv = new DataView(new ArrayBuffer(4));
dv.setInt32(0, 1e20, true);
checkEval([a[0], u[0], dv.getInt32(0, true)].join(','), "1661992960,0,1661992960");

;__ce.end(undefined);
