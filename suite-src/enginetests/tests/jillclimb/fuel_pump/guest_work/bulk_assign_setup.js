/*---
description: jillclimb fuel_pump::guest_work::bulk_assign_setup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("const n = 128;\nlet chain = null;\nfor (let i = 0; i < n; ++i) chain = Object.create(chain);\nconst target = Object.create(chain);\nconst source = {};\nfor (let i = 0; i < n; ++i) source[i] = i;\n"), "127");

;__ce.end(undefined);
