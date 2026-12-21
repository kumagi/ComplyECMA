/*---
description: sm ecma_5/Global/bug-320887.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
// `var x` should not call the getter of an existing global property.

var hit = 0;
Object.defineProperty(this, "x", {
    get: function () { return ++hit; },
    configurable: true
});
eval("var x;");
assertEq(hit, 0);

// The declaration should not have redefined the global x, either.
assertEq(x, 1);
assertEq(x, 2);

reportCompare(0, 0);

;__ce.end(undefined);
