/*---
description: jit basic/bug1066414.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for (var [...y] in Object) {} // dont assert

;__ce.end(undefined);
