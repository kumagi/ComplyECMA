/*---
description: qjs dynamic_import_rejection_handled.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
/*---
flags: [qjs:track-promise-rejections]
---*/

// import() of a throwing module must not leak the module's internal rejection.
const error = await import("./tests-fixture_throwing_module_FIXTURE.js").then(() => 'ok', e => e)
print('Got this error:', error.message)

;__ce.end(undefined, $DONE);
