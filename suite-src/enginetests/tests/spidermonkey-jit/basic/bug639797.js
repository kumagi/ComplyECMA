/*---
description: jit basic/bug639797.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
Function("with([]){const x=0}")()

;__ce.end(undefined);
