/*---
description: jillclimb typed_factory::bounded_native_stack
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let k = 64,\n  x = {\n    valueOf() {\n      return --k ? Uint8Array.from([x])[0] + 1 : 1;\n    },\n  };\ntry {\n  Uint8Array.from([x])[0] === 64;\n} catch (e) {\n  false;\n}\n"), "true");

;__ce.end(undefined);
