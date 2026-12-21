/*---
description: jit parser/bug-1090096.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + "asserts.js");

assertThrowsInstanceOf(
    () => Function(`
for (let {
    [
        function(x) {;
        }
    ]: {}
} in 0
`),
    SyntaxError)

;__ce.end(undefined);
