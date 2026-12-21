/*---
description: jit basic/bug851756.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

({ x: false })[String] = 7
eval("[{x:3}]")

;__ce.end(undefined);
