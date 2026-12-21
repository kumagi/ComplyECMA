/*---
description: jit auto-regress/bug620315.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-fc50c521bf48-linux
// Flags: -j -m
//
new Function('"use strict"; for (var j = 0; j < 9; ++j) { 4 > this; }')()

;__ce.end(undefined);
