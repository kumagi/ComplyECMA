/*---
description: jit basic/bug578041.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
this.__defineGetter__('x', () => new Float32Array());
with(this)
    x;

;__ce.end(undefined);
