/*---
description: jit gc/bug-1004457.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var argObj = (function () { return arguments })();
gczeal(4);
delete argObj.callee;

;__ce.end(undefined);
