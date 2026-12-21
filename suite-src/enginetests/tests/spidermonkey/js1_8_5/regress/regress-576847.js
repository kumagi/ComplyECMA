/*---
description: sm js1_8_5/regress/regress-576847.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-js1_8_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 */

/* Don't crash. */
try {
    eval("function f(){}(((f)for(x in function(){}))())");
    var threwTypeError = false;
} catch (x) {
    var threwTypeError = x instanceof TypeError;
}
assertEq(threwTypeError, true);

/* Properly bind f. */
assertEq(eval("function f() {}; var i = (f for (f in [1])); uneval([n for (n in i)])"),
         '["0"]');

reportCompare(true, true);

;__ce.end(undefined);
