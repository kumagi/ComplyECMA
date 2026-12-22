/*---
description: jillclimb wasm_js_snapshot::wasm_adapter_forwards_tail_referrer
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\"use strict\";\nconst tail = () => get();\n"), "use strict");

;__ce.end(undefined);
