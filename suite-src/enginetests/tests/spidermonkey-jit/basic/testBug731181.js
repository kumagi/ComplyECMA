/*---
description: jit basic/testBug731181.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
gczeal(2,1);
/a/y.exec('a');

;__ce.end(undefined);
