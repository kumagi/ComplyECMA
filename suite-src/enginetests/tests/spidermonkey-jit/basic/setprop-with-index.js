/*---
description: jit basic/setprop-with-index.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f()
{
  arguments['4294967295'] = 2;
}
assertEq(f(), undefined);

;__ce.end(undefined);
