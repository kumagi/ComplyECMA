/*---
description: jit gc/bug-1035371.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
x = function() {};
y = new WeakMap;
selectforgc({});;
y.set(x, Symbol());

;__ce.end(undefined);
