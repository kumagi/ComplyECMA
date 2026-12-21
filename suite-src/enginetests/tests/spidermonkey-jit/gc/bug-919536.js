/*---
description: jit gc/bug-919536.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
if ("gczeal" in this) {
  gczeal(2, 1000);

  var a = new Array(10 * 1000);

  var i = a.length;
  while (i-- != 0) {
    switch (i % 3) {
     case 0:
      a[i] = { };
      break;
    }
  }

  gc();
}


;__ce.end(undefined);
