/*---
description: jit closures/bug540131.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
try {
 (function() {
   { let x = (eval("for(y in[0,0,0,0]){}")); }
 })()
} catch(e) {}

;__ce.end(undefined);
