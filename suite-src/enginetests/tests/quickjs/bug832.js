/*---
description: qjs bug832.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
const m = await import("./tests-empty_FIXTURE.js")
print(m) // should not throw

;__ce.end(undefined, $DONE);
