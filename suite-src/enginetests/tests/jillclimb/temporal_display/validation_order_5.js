/*---
description: jillclimb temporal_display::validation_order_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const z = new Temporal.ZonedDateTime(0n, \"UTC\");\ntry {\n  z.toString({\n    smallestUnit: \"hour\",\n    timeZoneName: {\n      toString() {\n        throw 45;\n      },\n    },\n  });\n  false;\n} catch (e) {\n  e === 45;\n}\n"), "true");

;__ce.end(undefined);
