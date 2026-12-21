/*---
description: jit auto-regress/bug654665.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-3062ff7fef83-linux
// Flags: -m -n -a
//
test();
function test()
{
  for (var i = 0; i < 0e2.length; );
}

;__ce.end(undefined);
