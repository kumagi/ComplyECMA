/*---
description: jit basic/bug883523.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
if(1) /a/.test("a");  // should not be a SyntaxError.

;__ce.end(undefined);
