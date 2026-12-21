/*---
description: sm ecma_5/misc/unicode-identifier-82f1.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_5-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 */

var o = {}
try {
    eval('o.\\u82f1 = 42;');
}
catch (e) {
    assertEq('should not fail', true);
}
assertEq(o['\u82f1'], 42);

if (typeof reportCompare == 'function')
    reportCompare(true, true);

;__ce.end(undefined);
