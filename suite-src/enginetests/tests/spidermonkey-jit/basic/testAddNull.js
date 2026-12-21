/*---
description: jit basic/testAddNull.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function testAddNull()
{
  var rv;
  for (var x = 0; x < 9; ++x)
    rv = null + [,,];
  return rv;
}
assertEq(testAddNull(), "null,");

;__ce.end(undefined);
