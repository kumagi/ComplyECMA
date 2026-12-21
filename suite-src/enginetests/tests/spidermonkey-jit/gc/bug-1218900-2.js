/*---
description: jit gc/bug-1218900-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: Error
---*/
// |jit-test| error: Error
startTimingMutator();
startTimingMutator();
