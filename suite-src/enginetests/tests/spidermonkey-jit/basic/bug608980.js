/*---
description: jit basic/bug608980.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

/* Don't trip bogus assert. */

function foo()
{
  var x;
  while (x = 0) {
    x = 1;
  }
}
foo();

;__ce.end(undefined);
