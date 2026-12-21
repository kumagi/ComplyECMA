/*---
description: jit arrays/new-array-int-undefined-args.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for (var i = 0; i < 1e4; i++)
  assertEq(new Array(0, undefined).length, 2, "bad, i: " + i);

;__ce.end(undefined);
