/*---
description: jillclimb lower_pattern::pattern::catch_bindings_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try {\n  throw {};\n} catch ({ a: { x } = { x: 7 } }) {\n  x;\n}\n"), "7");

;__ce.end(undefined);
