/*---
description: jit basic/delete-array-elements.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var a = [0,1,2,3,4,5,6,7,8,9,10];
for (var i = 0; i < 10; i++)
    delete a[9 - i];
assertEq(a.length, 11);
for (i = 0; i < 10; i++)
    assertEq(a.hasOwnProperty(i), false);


;__ce.end(undefined);
