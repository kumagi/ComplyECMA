/*---
description: jit basic/testBug766064.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function loop(actual = 0)  {
  if (function() { actual++ })
  {}
  return actual;
}

assertEq(loop(), 0);

;__ce.end(undefined);
