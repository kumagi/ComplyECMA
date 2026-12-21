/*---
description: jit basic/bug587346-regexp-01.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var re = /(?:){1,60}/

;__ce.end(undefined);
