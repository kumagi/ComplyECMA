/*---
description: jillclimb fuel_pump::guest_work::filter_proxy_setup
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("var hits = 0;\nvar source = { keep: 42 };\nfor (let i = 0; i < 72; ++i) source[i] = i;\nvar proxy = new Proxy(source, {\n  ownKeys(target) {\n    ++hits;\n    return Reflect.ownKeys(target);\n  },\n});\n"), "71");

;__ce.end(undefined);
