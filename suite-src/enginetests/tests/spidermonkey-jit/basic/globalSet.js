/*---
description: jit basic/globalSet.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for (var i = 0; i < 500; i++)
  globalInt = i;

assertEq(globalInt, 499);

;__ce.end(undefined);
