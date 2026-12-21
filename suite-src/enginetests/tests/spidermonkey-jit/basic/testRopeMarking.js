/*---
description: jit basic/testRopeMarking.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
for (var i = 0; i < 10; ++i) {
    var arr = [];
    var s = "abcdefghijklmnop";
    for (var j = 0; j < 5000; ++j) {
        s = "<" + s + ">";
        arr.push(s);
    }
    gc();
    for (var j = 0; j < 5000; ++j) {
        arr[j].search("a");
    }
    gc();
}

;__ce.end(undefined);
