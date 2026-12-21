/*---
description: jit basic/bug639591.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
gczeal(2);
var x;
[eval("x")] ? eval("x") : 3;
eval("Object()");

;__ce.end(undefined);
