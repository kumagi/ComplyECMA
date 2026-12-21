/*---
description: jit basic/sleep-without-timeout.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// sleep() should work without timeout() prior to it.

sleep(0.001);
sleep(0.01);
sleep(0.1);
sleep(1);

;__ce.end(undefined);
