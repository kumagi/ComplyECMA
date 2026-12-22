/*---
description: jillclimb vm_function::initializer_frames
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("class C {\n  x = 42;\n}\ntry {\n  new C().x;\n} catch (e) {\n  1;\n}\n"), "42");

;__ce.end(undefined);
