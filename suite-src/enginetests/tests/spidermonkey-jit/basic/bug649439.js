/*---
description: jit basic/bug649439.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var o1 = new String("abc");
var o2 = o1[1];
o2[1];

;__ce.end(undefined);
