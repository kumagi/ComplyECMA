/*---
description: jit basic/bug652646.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function foo() {
  try {
    return 0;
  } catch (e) {
    try {
      return 1;
    } catch (e) {
    }
  }
}
foo();

;__ce.end(undefined);
