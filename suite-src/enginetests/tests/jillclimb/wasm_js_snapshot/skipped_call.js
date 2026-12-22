/*---
description: jillclimb wasm_js_snapshot::skipped_call
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let stale = false, refused = false;
try {
  stale = call(second, 0) === first;
} catch (error) {
  refused = error === null;
}
checkEval(stale ? -1 : refused && call(second, 0) === second ? 1 : 0, "0");


;__ce.end(undefined);
