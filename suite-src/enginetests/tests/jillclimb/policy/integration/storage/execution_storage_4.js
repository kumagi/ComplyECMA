/*---
description: jillclimb policy::integration::storage::execution_storage_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  const view = new BigInt64Array(1);\n  const wide = Atomics.store(view, 0, \"0x1ffffffffffffffff\");\n  wide === 36893488147419103231n\n    && Atomics.load(view, 0) === -1n\n    && BigInt.asIntN(65, \"0x10000000000000001\") === -18446744073709551615n\n    && wide > \"36893488147419103230\"\n    && !(wide >= \"1e2\")\n    && parseInt(-10121n, 2) === -5;\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
