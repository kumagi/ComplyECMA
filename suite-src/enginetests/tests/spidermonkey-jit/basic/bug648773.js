/*---
description: jit basic/bug648773.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
gczeal(2);
for (var loopa2 = 0; loopa2 < 13; loopa2++) {
  [, , , , , , ][new Float64Array()] = 72413.8139177333;
}

;__ce.end(undefined);
