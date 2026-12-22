/*---
description: jillclimb subject::upstream_memory_and_fuel_are_independent
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  const a = new Uint8Array(67108865);\n  a[67108864] = 37;\n  a[67108864];\n} catch (_) {\n  -1;\n}\n"), "37");

;__ce.end(undefined);
