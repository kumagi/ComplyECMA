/*---
description: jit auto-regress/bug583675.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: TypeError
---*/
// |jit-test| error:TypeError

// Binary: cache/js-dbg-32-2ee92d697741-linux
// Flags: -m
//
{
    gczeal(2)
}
(function () {
    ''.w()
})()
