/*---
description: jit basic/bug666448.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
assertEq(["a"].map(escape)[0], ["a"].map(function(s) {return escape(s);})[0]);

;__ce.end(undefined);
