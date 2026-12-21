/*---
description: jit basic/testSetGetterOnlyProperty.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var o = { get x() { return 17; } };
for (var j = 0; j < 5; ++j)
  o.x = 42;

assertEq(true, true);

;__ce.end(undefined);
