/*---
description: jit gc/bug-1055219.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
gczeal(13);
function A() {};
A.prototype = [];
function B() {};
B.prototype = new A();

;__ce.end(undefined);
