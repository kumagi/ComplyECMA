/*---
description: jit basic/bug660173.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
(function() {}).apply(null, (function() {
    var x;
    return (x = arguments);  
})());

;__ce.end(undefined);
