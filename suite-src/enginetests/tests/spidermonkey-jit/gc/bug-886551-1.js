/*---
description: jit gc/bug-886551-1.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
if (this.hasOwnProperty('Intl')) {
    gc();
    gcslice(1);
    var thisValues = [ "x" ];
    thisValues.forEach(function (value) {
            var format = Intl.DateTimeFormat.call(value);
    });
}

;__ce.end(undefined);
