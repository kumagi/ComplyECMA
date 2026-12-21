/*---
description: jit auto-regress/bug488034.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-e1257570fef8-linux
// Flags:
//
(function(){
  var x;
  eval("var x; ((function ()x)())");
})()

;__ce.end(undefined);
