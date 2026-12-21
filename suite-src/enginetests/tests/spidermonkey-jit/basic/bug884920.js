/*---
description: jit basic/bug884920.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: parse
  type: SyntaxError
---*/
// |jit-test| error:SyntaxError

function testcase({}, a = b, ... x)  {
  "use strict";
  function f() { };
  with ( f(3) );
}
