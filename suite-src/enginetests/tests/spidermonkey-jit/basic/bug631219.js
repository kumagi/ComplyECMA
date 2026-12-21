/*---
description: jit basic/bug631219.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// don't assert or crash
function g(o) {
    o.__proto__ = arguments;
    o.length = 123;
}
function f() {
    g(arguments);
}
f();


;__ce.end(undefined);
