/*---
description: jillclimb fuel_pump::guest_work::bulk_typed_keys_setup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const n = 128;
const view = new Uint8Array(n);
const last = Symbol();
view[last] = 1;
for (let i = 0; i < n; ++i) view["k" + i] = i;
delete view.k0;
checkEval(view.k0 = 42, "42");


;__ce.end(undefined);
