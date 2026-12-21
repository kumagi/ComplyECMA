/*---
description: jit basic/testInitProtoPrimitive.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for (var i = 0; i < 10; i++)
    "" + {__proto__: 'aaa'};

;__ce.end(undefined);
