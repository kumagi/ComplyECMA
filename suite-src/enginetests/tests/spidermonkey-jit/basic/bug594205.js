/*---
description: jit basic/bug594205.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var re = /a(b)c/;

for (var i = 0; i < 10; i++) {
    // These two are of a form where we can convert exec() to test().
    if (!re.exec("abc")) print("huh?");
    re.exec("abc");
}

RegExp.prototype.test = 1;

for (var i = 0; i < 10; i++) {
    // These two are the same form, but we've replaced test(), so we must
    // not convert.
    if (!re.exec("abc")) print("huh?");     // don't crash/assert
    re.exec("abc");                         // don't crash/assert
}

;__ce.end(undefined);
