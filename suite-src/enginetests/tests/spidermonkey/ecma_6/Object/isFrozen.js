/*---
description: sm ecma_6/Object/isFrozen.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_6-shell.js, sm-shell.js]
flags: [noStrict]
---*/
/*
 * Any copyright is dedicated to the Public Domain.
 * https://creativecommons.org/publicdomain/zero/1.0/
 */

var BUGNUMBER = 1071464;
var summary = "Object.isFrozen() should return true when given primitive values as input";

print(BUGNUMBER + ": " + summary);
assertEq(Object.isFrozen(), true);
assertEq(Object.isFrozen(undefined), true);
assertEq(Object.isFrozen(null), true);
assertEq(Object.isFrozen(1), true);
assertEq(Object.isFrozen("foo"), true);
assertEq(Object.isFrozen(true), true);
if (typeof Symbol === "function") {
    assertEq(Object.isFrozen(Symbol()), true);
}

if (typeof reportCompare === "function")
    reportCompare(true, true);

;__ce.end(undefined);
