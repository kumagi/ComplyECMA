/*---
description: jit basic/testBug776191.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
(function() {
    {
      let a, b, c;
        ((function() {
            with({}) { { let b; { ((function() { c = 0 })()) } } }
        })())
    }
})()

;__ce.end(undefined);
