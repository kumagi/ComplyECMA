/*---
description: jit basic/bug582479.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for (b = 0; b < 2; b++) {
    / /.exec(function(){})
}


;__ce.end(undefined);
