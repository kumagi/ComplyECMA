/*---
description: jillclimb temporal_display::validation_order
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const i = new Temporal.Instant(0n);\ntry {\n  i.toString({\n    smallestUnit: \"day\",\n    get timeZone() {\n      throw 42;\n    },\n  });\n  false;\n} catch (e) {\n  e === 42;\n}\n"), "true");

;__ce.end(undefined);
