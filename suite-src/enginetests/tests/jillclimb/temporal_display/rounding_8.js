/*---
description: jillclimb temporal_display::rounding_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  new Temporal.PlainDateTime(275760, 9, 13, 23, 59, 59, 999).toString({\n    fractionalSecondDigits: 0,\n    roundingMode: \"ceil\",\n  });\n  false;\n} catch (e) {\n  e instanceof RangeError;\n}\n"), "true");

;__ce.end(undefined);
