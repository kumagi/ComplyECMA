/*---
description: jit arguments/bug956173.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function foo() {
    {
      let x=arguments;
      return function() { return x; };
    }
}
foo()();

;__ce.end(undefined);
