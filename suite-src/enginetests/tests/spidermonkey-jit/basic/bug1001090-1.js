/*---
description: jit basic/bug1001090-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
(function() { let arguments })();
(() => { let arguments; })()

;__ce.end(undefined);
