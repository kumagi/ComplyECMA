/*---
description: jit basic/bug700300.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for (let j = 0; j < (20); ++(__lookupSetter__)) {
  function g() { j; }
  j++;
}

;__ce.end(undefined);
