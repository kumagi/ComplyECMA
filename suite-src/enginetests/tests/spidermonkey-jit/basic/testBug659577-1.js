/*---
description: jit basic/testBug659577-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
Function("for(;(function(){([x],0)});x){}var x")

;__ce.end(undefined);
