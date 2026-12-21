/*---
description: jit basic/bug660597.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

function foo() {
  with(foo) this["00"]=function(){}
}
new foo;

;__ce.end(undefined);
