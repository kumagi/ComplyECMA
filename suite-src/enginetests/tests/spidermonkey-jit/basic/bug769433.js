/*---
description: jit basic/bug769433.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

function stringConvert() {
  var a = Uint32Array.prototype;
  for (var i = 0; i < 10; i++) {
    a[0] = i;
  }
}
stringConvert();

;__ce.end(undefined);
