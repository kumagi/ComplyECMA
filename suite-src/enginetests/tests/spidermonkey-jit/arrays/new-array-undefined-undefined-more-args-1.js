/*---
description: jit arrays/new-array-undefined-undefined-more-args-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for (var i = 0; i < 1e4; i++)
{
  assertEq(typeof new Array(undefined, undefined, 1, 2, 3, 4).sort()[0],
           "number",
           "bad, i: " + i);
}

;__ce.end(undefined);
