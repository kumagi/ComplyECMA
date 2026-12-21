/*---
description: sm js1_8_5/regress/regress-694306.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-js1_8_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
// Any copyright is dedicated to the Public Domain.
// http://creativecommons.org/licenses/publicdomain/

var x;
try {
    eval("var {if} = {'if': 1};");
} catch (exc) {
    x = exc;
}
assertEq(x instanceof SyntaxError, true);
assertEq("if" in this, false);

x = undefined;
try {
    Function("var {if} = {'if': 1};");
} catch (exc) {
    x = exc;
}
assertEq(x instanceof SyntaxError, true);

reportCompare(0, 0, 'ok');

;__ce.end(undefined);
