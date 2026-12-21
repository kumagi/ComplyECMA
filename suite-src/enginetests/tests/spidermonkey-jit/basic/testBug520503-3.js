/*---
description: jit basic/testBug520503-3.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
(Function("for (var a = 0; a < 6; a++) {\
        (function sum_indexing(b, c) {\
            return b.length == c ? 0 : b[c] + sum_indexing(b, c + 1)\
        })([(void 0), Infinity, Infinity], 0)\
}"))()


;__ce.end(undefined);
