/*---
description: jit basic/bug625399.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function a(bb) {
    "use strict";
    return;
    this.d = function() { bb; };
}
for (var i = 0; i <= 9; i++)
    a();

;__ce.end(undefined);
