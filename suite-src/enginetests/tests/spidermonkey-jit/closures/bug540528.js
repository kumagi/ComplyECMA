/*---
description: jit closures/bug540528.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
(function() {
  var a
  eval("for(b in[0,0,0,0]){}[a=0]")
})()

;__ce.end(undefined);
