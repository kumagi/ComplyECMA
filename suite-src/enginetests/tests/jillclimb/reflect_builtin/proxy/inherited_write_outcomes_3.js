/*---
description: jillclimb reflect_builtin::proxy::inherited_write_outcomes_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let view = new BigInt64Array([3n]);\nlet receiver = new Proxy(view, { defineProperty: Reflect.defineProperty });\nlet value = {\n  valueOf() {\n    throw view;\n  },\n};\ntry {\n  Reflect.set({}, 0, value, receiver);\n  false;\n} catch (e) {\n  e === view && view[0] === 3n;\n}\n"), "true");

;__ce.end(undefined);
