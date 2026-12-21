/*---
description: jit basic/bug642161.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
assertEq(JSON.stringify(0 | "prefix" || Boolean), undefined);

;__ce.end(undefined);
