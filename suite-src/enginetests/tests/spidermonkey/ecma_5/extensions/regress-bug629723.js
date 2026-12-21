/*---
description: sm ecma_5/extensions/regress-bug629723.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
function f(foo) {
    "use strict";
    foo.bar;
}

var actual;
try {
    f();
    actual = "no error";
} catch (x) {
    actual = (x instanceof TypeError) ? "type error" : "some other error";
    actual += (/use strict/.test(x)) ? " with directive" : " without directive";
}

reportCompare("type error without directive", actual,
              "decompiled expressions in error messages should not include directive prologues");

;__ce.end(undefined);
