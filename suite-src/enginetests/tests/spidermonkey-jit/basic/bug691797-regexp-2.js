/*---
description: jit basic/bug691797-regexp-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var re = /.*(a\w).*/i;
var str = "abccccccad";
for (var k = 0; k < 100; k++) {
  re.test(str);
  assertEq('ad', RegExp['$1']);
}

;__ce.end(undefined);
