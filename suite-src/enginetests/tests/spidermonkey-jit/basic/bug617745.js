/*---
description: jit basic/bug617745.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

var array1 = ['0'];
var array2 = (new Array(1)).splice(0,0, array1);
assertEq("" + array2, "");

;__ce.end(undefined);
