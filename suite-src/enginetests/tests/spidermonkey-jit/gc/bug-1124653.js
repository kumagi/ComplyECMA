/*---
description: jit gc/bug-1124653.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var o = {};
gczeal(14);
for (var i = 0; i < 200; i++) {
    with (o) { }
}

;__ce.end(undefined);
