/*---
description: jit basic/defaultvalue-valueOf-is-noncallable-object.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var obj = { valueOf: {}, toString: function() { return 0; } };
for (var i = 0; i < 25; i++)
  assertEq(obj < 1, true);

;__ce.end(undefined);
