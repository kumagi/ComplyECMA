/*---
description: jit basic/bug568276.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function outer(a) { var b, c, d, e, f, g, h, i; function a() {} }

;__ce.end(undefined);
