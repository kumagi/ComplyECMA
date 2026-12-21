/*---
description: jit basic/bug613399.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// don't assert
/((?=()+))?/.exec("");


;__ce.end(undefined);
