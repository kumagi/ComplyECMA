/*---
description: jit basic/bug646968-5.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var y = 7;

switch (function () { with ({}) return y; }()) {
case 7:
    let y;
    break;
default:
    throw 'FAIL';
}

;__ce.end(undefined);
