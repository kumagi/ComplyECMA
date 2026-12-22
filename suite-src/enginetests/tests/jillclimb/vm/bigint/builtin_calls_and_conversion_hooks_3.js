/*---
description: jillclimb vm::bigint::builtin_calls_and_conversion_hooks_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const view = new DataView(new ArrayBuffer(8)),\n  wide = \"0X100000000000000000000000000000001\";\nview.setBigUint64(0, wide);\ntry {\n  view.setBigInt64(0, wide + \"0!\");\n  false;\n} catch (e) {\n  e instanceof SyntaxError && view.getBigUint64(0) === 1n;\n}\n"), "true");

;__ce.end(undefined);
