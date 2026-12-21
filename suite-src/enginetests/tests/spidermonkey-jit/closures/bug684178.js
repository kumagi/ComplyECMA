/*---
description: jit closures/bug684178.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var obj = {};
(function() {
    if (obj) {
        function f() { obj.x = 1; }
        obj.m = function() { f(); };
    }
})();
obj.m();
assertEq(obj.x, 1);

;__ce.end(undefined);
