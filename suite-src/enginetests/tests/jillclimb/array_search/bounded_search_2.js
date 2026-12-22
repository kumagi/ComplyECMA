/*---
description: jillclimb array_search::bounded_search_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  Array.prototype.indexOf.call({ length: 1 }, 7);\n} catch (e) {\n  true;\n}\n"), "-1");

;__ce.end(undefined);
