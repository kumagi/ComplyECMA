/*---
description: jit basic/bug1122534.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
negative:
  phase: runtime
  type: TypeError
---*/
// |jit-test| error: TypeError

function newFunc(x) { new Function(x)(); };
newFunc("\
function GetUnicodeValues(c) {\
    u = new Array();\
    if ((c >= 0x0100 && c < 0x0138) || (c > 0x1Bedb  && c < 0x0178))\
        return;\
    return u;\
}\
function Unicode(c) {\
    u = GetUnicodeValues(c);\
    this.upper = u[0];\
}\
for (var i = 0; i <= 0x017f; i++) { var U = new Unicode(i); }\
");
