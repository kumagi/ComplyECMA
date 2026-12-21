/*---
description: jit arrow-functions/prototype-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Arrow functions do not have a .prototype property.

assertEq("prototype" in (a => a), false);
assertEq("prototype" in (() => {}), false);

;__ce.end(undefined);
