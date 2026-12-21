/*---
description: jit basic/bug937089.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

function test1() {
  eval("with (arguments) var arguments = 0;");
}
test1();

function test2() {
  eval("eval('with (arguments) var arguments = 0;')");
}
test2();

;__ce.end(undefined);
