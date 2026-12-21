/*---
description: jit basic/relazify.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f(x) {
    return x * 3;
}
for (var i=0; i<100; i++) {
    f(i);
}
relazifyFunctions();

f(1);
f(1);

relazifyFunctions();

for (var i=0; i<10; i++) {
    f.call(null, i);
}

;__ce.end(undefined);
