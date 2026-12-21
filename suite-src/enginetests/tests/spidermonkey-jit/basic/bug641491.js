/*---
description: jit basic/bug641491.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function f1() {
}
function f2() {
}
function f3(o) {
    f2 = Date.prototype;
}
var key = Object.getOwnPropertyNames(f1)[30];
if(key) {
    f3 = f1[key];
}
gc(); 
gc();
try {
for(var i=0; i<10; i++) {
    delete f2[1];
    f3(function() {});
}
} catch (e) {}

;__ce.end(undefined);
