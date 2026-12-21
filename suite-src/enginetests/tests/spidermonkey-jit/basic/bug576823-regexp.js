/*---
description: jit basic/bug576823-regexp.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Sticky should work across disjunctions.

assertEq(/A|B/y.exec("CB"), null);

;__ce.end(undefined);
