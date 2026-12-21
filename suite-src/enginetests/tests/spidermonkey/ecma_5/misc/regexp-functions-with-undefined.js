/*---
description: sm ecma_5/misc/regexp-functions-with-undefined.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 */

var a = /undefined/.exec();
assertEq(a[0], 'undefined');
assertEq(a.length, 1);

a = /undefined/.exec(undefined);
assertEq(a[0], 'undefined');
assertEq(a.length, 1);

assertEq(/undefined/.test(), true);
assertEq(/undefined/.test(undefined), true);

assertEq(/aaaa/.exec(), null);
assertEq(/aaaa/.exec(undefined), null);

assertEq(/aaaa/.test(), false);
assertEq(/aaaa/.test(undefined), false);


assertEq("undefined".search(), 0);
assertEq("undefined".search(undefined), 0);
assertEq("aaaa".search(), 0);
assertEq("aaaa".search(undefined), 0);

a = "undefined".match();
assertEq(a[0], "");
assertEq(a.length, 1);
a = "undefined".match(undefined);
assertEq(a[0], "");
assertEq(a.length, 1);
a = "aaaa".match();
assertEq(a[0], "");
assertEq(a.length, 1);
a = "aaaa".match(undefined);
assertEq(a[0], "");
assertEq(a.length, 1);

if (typeof reportCompare === "function")
    reportCompare(true, true);

;__ce.end(undefined);
