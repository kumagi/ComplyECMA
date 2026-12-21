/*---
description: jit basic/bug519129.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
(function(){eval("for(l in[0,0,0]){}",0)})()

;__ce.end(undefined);
