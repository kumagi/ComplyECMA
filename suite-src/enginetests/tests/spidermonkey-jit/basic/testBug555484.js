/*---
description: jit basic/testBug555484.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var result = "";
o = { valueOf:function(){ throw "cow" } };
try {
    String.fromCharCode(o);
} catch (e) {
    result = e.toString();
}
assertEq(result, "cow");

;__ce.end(undefined);
