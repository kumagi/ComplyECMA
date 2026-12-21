/*---
description: jit basic/string-regexp-capture-groups.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
"abcdefg".match(/(x)y(z)/g);
assertEq(RegExp.$1, "");

assertEq("abcdef".match(/a(b)cd/g)[0], "abcd");
assertEq(RegExp.$1, "b");
assertEq(RegExp.$2, "");

"abcdef".match(/(a)b(c)/g);
assertEq(RegExp.$1, "a");
assertEq(RegExp.$2, "c");
assertEq(RegExp.$3, "");

"abcabdabe".match(/(a)b(.)/g);
assertEq(RegExp.$1, "a");
assertEq(RegExp.$2, "e");

"abcdefg".match(/(x)y(z)/g);
assertEq(RegExp.$1, "a");    //If there's no match, we don't update the statics.

"abcdefg".match(/(g)/g);
assertEq(RegExp.$1, "g");

;__ce.end(undefined);
