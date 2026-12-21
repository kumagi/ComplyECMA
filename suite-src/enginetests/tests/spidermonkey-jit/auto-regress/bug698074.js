/*---
description: jit auto-regress/bug698074.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-32-b01eb1ba58ce-linux
// Flags:
//
a = (0).__proto__
b = (0).__proto__
b.__defineSetter__("valueOf", function() {})
a + 8

;__ce.end(undefined);
