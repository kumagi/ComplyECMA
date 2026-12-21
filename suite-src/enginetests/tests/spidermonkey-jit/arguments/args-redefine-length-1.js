/*---
description: jit arguments/args-redefine-length-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function t()
{
  Object.defineProperty(arguments, "length", { value: 17 });
  for (var i = 0; i < 5; i++)
    assertEq(arguments.length, 17);
}
t();

;__ce.end(undefined);
