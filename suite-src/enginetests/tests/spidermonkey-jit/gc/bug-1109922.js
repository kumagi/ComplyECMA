/*---
description: jit gc/bug-1109922.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
if (this.hasOwnProperty("Intl")) {
    gczeal(14);
    b = {};
    b.__proto__ = evalcx("lazy");
    (function m(b) {})(b.Intl.Collator(0))
}

;__ce.end(undefined);
