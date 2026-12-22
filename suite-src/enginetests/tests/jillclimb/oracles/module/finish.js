/*---
description: jillclimb oracles::module::finish
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
globalThis.finish();
globalThis.log;

});

;__ce.end(undefined);
