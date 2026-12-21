/*---
description: jit basic/bug593611.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
(function() {
  __defineGetter__("x", /x/.constructor)
})()
for (var a = 0; a < 4; ++a) {
  if (a % 4 == 1) {
    gc()
  } else {
    print(x);
  }
}

;__ce.end(undefined);
