/*---
description: jit basic/bug798834.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
(function(start, stop, step) {
  stop = start;
  step = arguments[2];
  assertEq(stop, true);
})(true);

;__ce.end(undefined);
