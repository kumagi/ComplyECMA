/*---
description: jit auto-regress/bug732861.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: ReferenceError
---*/
// |jit-test| error:ReferenceError

// Binary: cache/js-dbg-64-1fd6c40d3852-linux
// Flags: --ion-eager
//

j = 0;
out1:
for ((exception) = 0; ; j++)
    if (j == 50)
        break out1;
while (dbgeval("[]").proto ? g : 50) {}
