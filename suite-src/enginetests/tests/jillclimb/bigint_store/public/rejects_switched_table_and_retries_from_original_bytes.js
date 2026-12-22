/*---
description: jillclimb bigint_store::public::rejects_switched_table_and_retries_from_original_bytes
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = { n: 5n }, alias = o;
checkEval(o.n === 5n, "true");


;__ce.end(undefined);
