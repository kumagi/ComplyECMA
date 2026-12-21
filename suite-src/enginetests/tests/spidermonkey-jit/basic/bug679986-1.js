/*---
description: jit basic/bug679986-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// don't assert
var m = "aaaa".match(/(?:|a)*/);

;__ce.end(undefined);
