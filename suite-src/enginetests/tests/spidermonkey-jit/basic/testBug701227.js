/*---
description: jit basic/testBug701227.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
(function f() { try {} catch(e) { let x } }).toString()

;__ce.end(undefined);
