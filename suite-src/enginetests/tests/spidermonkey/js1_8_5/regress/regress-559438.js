/*---
description: sm js1_8_5/regress/regress-559438.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-js1_8_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 * Contributor: Jason Orendorff
 */

function f(x) { return 1 + "" + (x + 1); }
reportCompare("12", f(1), "");
var g = eval("(" + f + ")");
reportCompare("12", g(1), "");

;__ce.end(undefined);
