/*---
description: jillclimb iterator_builtin::frame_quota
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("function f(n) {\n  return [n].values().some(v => v === 0 || f(v - 1));\n}\ntry {\n  f(32);\n} catch (e) {\n  27;\n}\n"), "true");

;__ce.end(undefined);
