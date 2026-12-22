/*---
description: jillclimb array_edit::nested_edits
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("var n = 96, a = [1];\nvar o = new Proxy(a, {\n  set(t, k, v) {\n    if (--n > 0) Array.prototype.fill.call(o, v);\n    t[k] = v;\n    return true;\n  },\n});\ntry {\n  Array.prototype.fill.call(o, 7);\n  n === 0 && a[0] === 7;\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
