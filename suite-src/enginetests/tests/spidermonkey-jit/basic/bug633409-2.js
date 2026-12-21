/*---
description: jit basic/bug633409-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// vim: set ts=8 sts=4 et sw=4 tw=99:

var o1 = {p1: 1};
var o2 = {p1: 1, p2: 2};

for(var x in o1) {
    for(var y in o2) {
        delete o2.p2;
    }
}

/* Don't fail cx->enumerators == obj assert, see bug comment #31 */


;__ce.end(undefined);
