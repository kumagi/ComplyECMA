/*---
description: jit basic/bug934789-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-ecma_6-shell.js, sm-lib-asserts.js, sm-shell.js]
flags: [noStrict]
---*/
load(libdir + "asserts.js");
assertThrowsInstanceOf(
    function() {
        function foo() {}
        foo = null;
        (function bar(e) {
            try {
                (function() { e; });
                throw 1;
            } catch (e) {
                foo();
            }
        })();
    },
    TypeError);

;__ce.end(undefined);
