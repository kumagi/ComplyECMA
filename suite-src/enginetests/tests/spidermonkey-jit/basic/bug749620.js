/*---
description: jit basic/bug749620.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 */

var v = [0, 0x7fffffff];
v.sort();

assertEq(v[0], 0);
assertEq(v[1], 0x7fffffff);

v = [0x7fffffff, 0];
v.sort();

assertEq(v[0], 0);
assertEq(v[1], 0x7fffffff);

;__ce.end(undefined);
