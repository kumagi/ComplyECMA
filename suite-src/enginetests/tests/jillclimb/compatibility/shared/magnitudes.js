/*---
description: jillclimb compatibility::shared::magnitudes
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// These three magnitudes share bucket 121 of 128. Inserting the third
// must skip the occupied left child after climbing past that bucket.
const values = [18n, 67n, 195n];
for (let i = 1; i <= 30; ++i) values.push(BigInt(i));

// Use up any spare credit before the 33rd distinct nonzero value, then
// release the temporary storage so the snapshot need not contain it.
const scratch = new ArrayBuffer(0, {maxByteLength: 1 << 20});
scratch.resize(scratch.maxByteLength);
const negative = -values[0];
scratch.resize(0);
function magnitude(i) { return i < 0 ? negative : values[i]; }
checkEval(magnitude(0) === 18n && magnitude(1) === 67n && magnitude(2) === 195n && negative === -18n, "true");


;__ce.end(undefined);
