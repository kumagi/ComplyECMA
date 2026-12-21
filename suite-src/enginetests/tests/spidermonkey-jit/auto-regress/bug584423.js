/*---
description: jit auto-regress/bug584423.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-c761f8e85b8c-linux
// Flags:
//
uneval(Function("function r([],x){this.b=function(){x}}"))

;__ce.end(undefined);
