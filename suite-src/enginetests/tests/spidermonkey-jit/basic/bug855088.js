/*---
description: jit basic/bug855088.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

(function (y) {
    arguments.y = 2;
    with (0) var arguments=5;    
})(1);

;__ce.end(undefined);
