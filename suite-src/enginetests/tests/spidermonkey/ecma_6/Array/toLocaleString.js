/*---
description: sm ecma_6/Array/toLocaleString.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_6-shell.js, sm-shell.js]
flags: [onlyStrict]
---*/
"use strict";

Object.defineProperty(String.prototype, "toLocaleString", {
    get() {
        // Congratulations! You probably fixed primitive-this getters.
        // Change "object" to "string".
        assertEq(typeof this, "object");

        return function() { return typeof this; };
    }
})

assertEq(["test"].toLocaleString(), "string");

if (typeof reportCompare === "function")
    reportCompare(true, true);

;__ce.end(undefined);
