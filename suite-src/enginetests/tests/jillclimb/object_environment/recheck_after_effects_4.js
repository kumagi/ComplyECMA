/*---
description: jillclimb object_environment::recheck_after_effects_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("let o = {\n  x: 1,\n  get [Symbol.unscopables]() {\n    delete this.x;\n  },\n};\nwith (o) x === undefined;\n"), "true");

;__ce.end(undefined);
