/*---
description: jillclimb typed_transform::aliased_map_rechecks_bounds_after_conversion
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("var a = new BigInt64Array(1), o = {}, calls = 0;\na.constructor = o;\no[Symbol.species] = Uint8Array;\ntry {\n  a.map(() => {\n    calls++;\n    return 1;\n  });\n  false;\n} catch (e) {\n  e instanceof TypeError && calls === 0;\n}\n"), "true");

;__ce.end(undefined);
