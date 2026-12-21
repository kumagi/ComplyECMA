/*---
description: jit basic/bug690732.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

var o4 = Object.freeze({ 
  set: function(summary) {}       
});

;__ce.end(undefined);
