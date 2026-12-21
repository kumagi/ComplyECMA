/*---
description: jit basic/bug645293.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
/* Don't assert. */
function f() {
    NaN++;
    --NaN;
    Infinity--;
    ++Infinity;
    undefined++;
    --undefined;
    ++Math;
    Math--;
}
f();
;__ce.end(undefined);
