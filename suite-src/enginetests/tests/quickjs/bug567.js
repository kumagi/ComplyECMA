/*---
description: qjs bug567.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [module, async]
---*/
import "./complyecma-setup_FIXTURE.js";
import {f} from "./tests-fixture_cyclic_import_FIXTURE.js"
export {f}
export function g(x) { return x + 1 }
assert(f(1), 4)

;__ce.end(undefined, $DONE);
