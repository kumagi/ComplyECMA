/*---
description: sm ecma_6/Object/isSealed.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_6-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/*
 * Any copyright is dedicated to the Public Domain.
 * https://creativecommons.org/publicdomain/zero/1.0/
 */

var BUGNUMBER = 1062860;
var summary = "Object.isSealed() should return true when given primitive values as input";

print(BUGNUMBER + ": " + summary);
assertEq(Object.isSealed(), true);
assertEq(Object.isSealed(undefined), true);
assertEq(Object.isSealed(null), true);
assertEq(Object.isSealed(1), true);
assertEq(Object.isSealed("foo"), true);
assertEq(Object.isSealed(true), true);
if (typeof Symbol === "function") {
    assertEq(Object.isSealed(Symbol()), true);
}

if (typeof reportCompare === "function")
    reportCompare(true, true);

;__ce.end(undefined);
