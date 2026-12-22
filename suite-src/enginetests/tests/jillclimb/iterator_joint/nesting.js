/*---
description: jillclimb iterator_joint::nesting
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let h = [8];\nfor (let i = 0; i < 64; i++) h = Iterator.concat(h);\ntry {\n  h.next().value === 8 && h.next().done;\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
