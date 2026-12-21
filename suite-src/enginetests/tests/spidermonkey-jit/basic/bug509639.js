/*---
description: jit basic/bug509639.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// don't crash

(function(){ var c; eval("for(c in [1,2,3,4]) {}") })();

;__ce.end(undefined);
