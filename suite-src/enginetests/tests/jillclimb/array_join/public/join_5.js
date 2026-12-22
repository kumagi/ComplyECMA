/*---
description: jillclimb array_join::public::join_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let mark = {};\nlet read = false;\nlet x = {\n  length: 2,\n  get 0() {\n    throw mark;\n  },\n  get 1() {\n    read = true;\n  },\n};\ntry {\n  Array.prototype.join.call(x);\n  false;\n} catch (e) {\n  e === mark && !read;\n}\n"), "true");

;__ce.end(undefined);
