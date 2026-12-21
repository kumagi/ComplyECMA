/*---
description: jit basic/bug570663-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// don't crash
for (var a = 0; a < 4; a++) {
  switch (NaN) {}
}

;__ce.end(undefined);
