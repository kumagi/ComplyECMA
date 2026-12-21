/*---
description: qjs bug999.js
info: source=quickjs-ng license=MIT rev=39a6f2e
includes: [host.js, quickjs.js]
flags: [noStrict]
---*/
function* f(r){ return r } // must return r
[...f({})]


;__ce.end(undefined);
