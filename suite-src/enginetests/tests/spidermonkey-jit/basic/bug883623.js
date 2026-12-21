/*---
description: jit basic/bug883623.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

(function() {
    eval("\
        arguments.valueOf();\
        with (function(){}){};\
    ");
})()
;__ce.end(undefined);
