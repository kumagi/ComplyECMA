/*---
description: jit basic/testObjectLength.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testObjectLength()
{
  var counter = 0;
  var a = {};
  a.length = 10000;
  for (var i = 0; i < a.length; i++)
    counter++;
  return counter;
}
assertEq(testObjectLength(), 10000);

;__ce.end(undefined);
