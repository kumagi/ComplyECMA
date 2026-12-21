/*---
description: jit basic/defaultvalue-toString-is-noncallable-object.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var obj = { toString: {}, valueOf: function() { return "foopy"; } };
for (var i = 0; i < 25; i++)
  assertEq(String(obj), "foopy");

;__ce.end(undefined);
