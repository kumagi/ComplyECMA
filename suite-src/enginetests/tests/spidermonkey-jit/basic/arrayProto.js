/*---
description: jit basic/arrayProto.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

for (var i = 0; i < 15; i++) {
  var x = Object.create([]);
  assertEq(x.length, 0);
}

for (var i = 0; i < 15; i++) {
  function foo() {}
  foo.prototype = [];
  var x = new foo();
  assertEq(x.length, 0);
}

;__ce.end(undefined);
