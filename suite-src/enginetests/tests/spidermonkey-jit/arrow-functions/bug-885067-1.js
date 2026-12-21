/*---
description: jit arrow-functions/bug-885067-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
(function() {
    a = (b => eval("0; [arguments]"))();
})();

;__ce.end(undefined);
