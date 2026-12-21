/*---
description: jit basic/test-apply-many-args.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(x) {
    if (x == 0)
        return;
    arguments[0]--;
    f.apply(null, arguments);
}

// When the apply-optimization isn't on, each recursive call chews up the C
// stack, so don't push it.
a = [20];

for (var i = 0; i < 2000; ++i)
  a.push(i);
f.apply(null, a);

;__ce.end(undefined);
