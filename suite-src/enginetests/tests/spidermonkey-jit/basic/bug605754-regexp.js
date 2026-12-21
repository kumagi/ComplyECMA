/*---
description: jit basic/bug605754-regexp.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var result = "foobarbaz".replace(/foo(bar)?bar/, "$1");
assertEq(result, "baz");

;__ce.end(undefined);
