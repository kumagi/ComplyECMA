/*---
description: jit arguments/args-redefine-length-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function t()
{
  var a = arguments;
  Object.defineProperty(a, "length", { value: 17 });
  for (var i = 0; i < 5; i++)
    assertEq(a.length, 17);
}
t();

;__ce.end(undefined);
