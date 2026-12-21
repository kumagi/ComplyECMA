/*---
description: jit arrow-functions/strict-3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// "use strict" is not special as the body of an arrow function without braces.

var f = (a = obj => { with (obj) return x; }) => "use strict";
assertEq(f(), "use strict");

;__ce.end(undefined);
