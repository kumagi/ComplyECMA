/*---
description: jit basic/bug569651.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// don't crash or assert

+Function("switch(\"\"){case 1:case 8:}");
;__ce.end(undefined);
