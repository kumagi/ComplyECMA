/*---
description: jit basic/bug657901.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f() {};
function g(o) {
    f = new Function("");
    eval("");
}
g({});
g({});
f++;

;__ce.end(undefined);
