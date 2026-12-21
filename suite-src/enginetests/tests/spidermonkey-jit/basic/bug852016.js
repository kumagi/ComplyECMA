/*---
description: jit basic/bug852016.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: SyntaxError
---*/
//|jit-test| error: SyntaxError

(function() {
    x = "arguments";
    f = eval("(function(){return(c for (x in eval('print(arguments[0])')))})");
    for (e in f()) {
        (function() {});
    }
})(3)
