/*---
description: jillclimb array_search::reverse_search_charges_for_every_hole
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const a = new Array(2000000);\nObject.defineProperty(a, \"0\", {\n  get() {\n    throw 2;\n  },\n});\ntry {\n  a.lastIndexOf(7);\n  false;\n} catch (e) {\n  e === 2;\n}\n"), "true");

;__ce.end(undefined);
