/*---
description: jit basic/bug824856.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: TypeError
---*/
// |jit-test| error: TypeError
RegExp("(&)??\\1}").test("&D")
"xy".match(/((x)??){2}y/)
"\u66d6J".split(/((\u66d6)??){7}J/)
"2\"".match("(((2)??)+\")")()

