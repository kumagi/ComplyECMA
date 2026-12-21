/*---
description: jit arrow-functions/precedence-5.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// map(x => x, 32) is two arguments, not one

assertEq("" + [1, 2, 3, 4].map(x => x, 32), "1,2,3,4");

;__ce.end(undefined);
