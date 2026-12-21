/*---
description: jit basic/bug614915.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var s = [undefined, undefined].sort();
assertEq(s.length, 2);

;__ce.end(undefined);
