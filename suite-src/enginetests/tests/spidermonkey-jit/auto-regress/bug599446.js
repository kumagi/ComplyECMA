/*---
description: jit auto-regress/bug599446.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-1c913526c597-linux
// Flags:
//
(function () {
    x = constructor
})()
new(x)(x)

;__ce.end(undefined);
