/*---
description: jit basic/bug535760.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
/* vim: set ts=8 sts=4 et sw=4 tw=99: */
function foundit(items, n) {
    for (var i = 0; i < 10; i++)
        arguments[2](items, this);
}

function dostuff() {
    print(this);
}
foundit('crab', 'crab', dostuff);

/* Don't crash or assert */


;__ce.end(undefined);
