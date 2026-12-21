/*---
description: jit basic/nestedContinue.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
x = 10;
outer:
while (x < 10) {
  while (x < 10) {
    if (x < 10)
      continue outer;
    while (x < 10) {
      y = 0;
    }
  }
}

;__ce.end(undefined);
