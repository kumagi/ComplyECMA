/*---
description: jit basic/bug643244.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
delete(0).__proto__.valueOf
eval("(function(){(0).valueOf();})")()

;__ce.end(undefined);
