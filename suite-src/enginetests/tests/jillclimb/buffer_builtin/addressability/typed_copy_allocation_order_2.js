/*---
description: jillclimb buffer_builtin::addressability::typed_copy_allocation_order_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  new BigInt64Array(new Uint8Array(1));\n} catch (e) {\n  true;\n}\n"), "true");

;__ce.end(undefined);
