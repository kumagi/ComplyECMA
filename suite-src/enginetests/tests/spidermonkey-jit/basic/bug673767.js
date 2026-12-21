/*---
description: jit basic/bug673767.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var stack = {};
stack.length += 3;

;__ce.end(undefined);
