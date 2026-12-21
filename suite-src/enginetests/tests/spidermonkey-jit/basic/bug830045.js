/*---
description: jit basic/bug830045.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

Array.prototype[1] = 'y';
var a = [0, (8)];
for (var i in a) {
    delete a[1];
}

;__ce.end(undefined);
