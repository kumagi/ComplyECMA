/*---
description: jit auto-regress/bug511836.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-16baceea5fe2-linux
// Flags:
//
for (a in (function () {
    return Iterator(function () {}).__proto__
})()) {
    ++b
}

;__ce.end(undefined);
