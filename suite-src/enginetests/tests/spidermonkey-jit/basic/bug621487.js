/*---
description: jit basic/bug621487.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

(function() { while (0) { var a, a = b; } })();

(function(b) { do { var a, a = b; } while (0); assertEq(a, 10); })(10);

;__ce.end(undefined);
