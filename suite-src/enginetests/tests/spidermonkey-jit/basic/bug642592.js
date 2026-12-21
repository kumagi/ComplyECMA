/*---
description: jit basic/bug642592.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var strings = new Array();
strings[0x7fffffff] = 0;

;__ce.end(undefined);
