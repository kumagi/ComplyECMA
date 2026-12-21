/*---
description: jit gc/bug-787703.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// |jit-test| slow;

eval(" function x() {}" + Array(241).join(" "));
for (var i = 0; i < 100; i++) {
    gczeal(4, 2);
    String(x);
}

;__ce.end(undefined);
