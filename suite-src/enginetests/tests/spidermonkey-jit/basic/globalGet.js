/*---
description: jit basic/globalGet.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
globalName = 907;
var globalInt = 0;
for (var i = 0; i < 500; i++)
  globalInt = globalName + i;

assertEq(globalInt, globalName + 499);

;__ce.end(undefined);
