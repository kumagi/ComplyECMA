/*---
description: jit basic/testStaticEvalScope.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Test that static eval scopes don't mess with statement nested scope logic in
// the frontend.
eval("if (true) { { let y; } } else {}")

;__ce.end(undefined);
