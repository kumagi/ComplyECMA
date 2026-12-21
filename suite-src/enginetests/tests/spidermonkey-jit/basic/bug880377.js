/*---
description: jit basic/bug880377.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var actual = '';
var obj0 = {}
obj2 = {};
obj2['b'+1] = 1;
if (actual[0] != 0[0])
  throw new i();
for (var k in obj2) {
  for (var apply in obj0)
    ++count;
}
;__ce.end(undefined);
