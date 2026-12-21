/*---
description: jit auto-regress/bug558618.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-e69034463eeb-linux
// Flags: -j
//
/* vim: set ts=8 sts=4 et sw=4 tw=99: */
function f() {
    this.search = function(a, b, c) {
        arguments[3] = { }
        arguments.length = 4;
        for (var i = 0; i < 100; i++) {
            print(arguments[3]);
        }
    }
}
var o = new f();
o.search({x: -1, y: -1, w: 100600, h: 100600});

;__ce.end(undefined);
