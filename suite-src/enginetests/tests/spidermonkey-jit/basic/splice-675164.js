/*---
description: jit basic/splice-675164.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function NPList() {}
NPList.prototype = new Array;

var list = new NPList();
list.push('a');

var cut = list.splice(0, 1);

assertEq(cut[0], 'a');
assertEq(cut.length, 1);
assertEq(list.length, 0);

var desc = Object.getOwnPropertyDescriptor(list, "0");
assertEq(desc, undefined);
assertEq("0" in list, false);

;__ce.end(undefined);
