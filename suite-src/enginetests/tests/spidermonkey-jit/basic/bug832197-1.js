/*---
description: jit basic/bug832197-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Don't assert.
''.search(evalcx("/(?:}?)/", undefined))
gc()
gc()

;__ce.end(undefined);
