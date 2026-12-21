/*---
description: jit basic/bug660203.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

function throwsRangeError(t) {
    try {
        var date = arguments;
        date.setTime
    } catch (err) {
    }
}
throwsRangeError();

;__ce.end(undefined);
