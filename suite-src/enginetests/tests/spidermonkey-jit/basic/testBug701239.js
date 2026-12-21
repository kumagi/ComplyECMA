/*---
description: jit basic/testBug701239.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
(function f(w) { for([w] in 1) {} }).toString();

;__ce.end(undefined);
