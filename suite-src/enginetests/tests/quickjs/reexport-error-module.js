/*---
description: qjs reexport-error-module.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
/* A re-export of a missing binding must blame the *source* module and the
   name looked up there -- exactly like a direct import of the same missing
   binding does. Comparing the two messages avoids depending on the module
   path surviving intact in the error: long absolute paths get truncated in
   the fixed-size atom buffer, so a substring check on the filename is
   unreliable in CI. */
const reexportErr = await import("./tests-fixture_reexport_missing_FIXTURE.js").then(() => null, e => e);
const directErr = await import("./tests-fixture_reexport_direct_FIXTURE.js").then(() => null, e => e);

assert(reexportErr instanceof SyntaxError);
assert(directErr instanceof SyntaxError);
assert(reexportErr.message, directErr.message);

;__ce.end(undefined, $DONE);
