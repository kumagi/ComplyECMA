/*---
description: jillclimb environment::providers::independent_provider_on_execution_and_restore
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let f = [];
for (let i = 0; i < 3; ++i) f[i] = () => ++i;
let alias = f[2];
checkEval(alias(), "3");


;__ce.end(undefined);
