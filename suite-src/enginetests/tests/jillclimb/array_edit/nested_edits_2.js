/*---
description: jillclimb array_edit::nested_edits_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("var n = 96,\n  a = {\n    length: 2,\n    get 1() {\n      let k = --n;\n      if (k === 0) return 1;\n      let child = Array.prototype.with.call(a, 0, k);\n      if (child[0] !== k) throw k;\n      return child[1] + 1;\n    },\n  };\ntry {\n  let r = Array.prototype.with.call(a, 0, 96);\n  r[0] === 96 && r[1] === 96 && n === 0;\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
