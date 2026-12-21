/*---
description: jit auto-regress/bug621988.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-250bf984b8bc-linux
// Flags:
//
f = function() { L: 3; alert(5); }
print(f.toString(28800000,23,59,999));

;__ce.end(undefined);
