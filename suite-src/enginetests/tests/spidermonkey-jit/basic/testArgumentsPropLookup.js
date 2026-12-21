/*---
description: jit basic/testArgumentsPropLookup.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
(function() {
    var s = "__proto__";
    assertEq(arguments[s], Object.prototype);   
})();

Object.defineProperty(Object.prototype, "foo", {
    get:function() {
        this.bar = 42;
        return 41
    }
});

(function() {
    var s = "foo";
    assertEq(arguments[s], 41);
    s = "bar";
    assertEq(arguments[s], 42);
    assertEq("bar" in Object.prototype, false);
})();

;__ce.end(undefined);
