/*---
description: jillclimb subject::upstream_fuel_follows_the_session
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const b = new ArrayBuffer(1, { maxByteLength: 1048576 });
const view = new Uint8Array(b);
for (let i = 0; i < 50; i++) {
  b.resize(1048576);
  view[0]++;
  b.resize(1);
}
checkEval(view[0], "50");


;__ce.end(undefined);
