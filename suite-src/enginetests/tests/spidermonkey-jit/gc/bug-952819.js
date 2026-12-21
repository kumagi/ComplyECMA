/*---
description: jit gc/bug-952819.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
verifypostbarriers()
verifyprebarriers()
verifypostbarriers()

;__ce.end(undefined);
