/*---
description: jit basic/testToLocaleString.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var str = (3.14).toLocaleString();
assertEq(str[str.length-1], "4");
;__ce.end(undefined);
