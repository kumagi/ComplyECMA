/*---
description: jit basic/testBug761863.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
gczeal(4);
function blah() {
  var i = 1;
  function o() {}
  function k() { i++; }
  o.x = 0;
  for (var j = 0; j < 100; ++j) {
      i = {a: o, b: k};
      i++;
  }
}
blah();

;__ce.end(undefined);
