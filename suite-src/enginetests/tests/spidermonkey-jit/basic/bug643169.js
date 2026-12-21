/*---
description: jit basic/bug643169.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for(var i=0; i<3; i++) {
    var x;
    function ff() {}
    with(this) {}
    x;
    x = true;
}

;__ce.end(undefined);
