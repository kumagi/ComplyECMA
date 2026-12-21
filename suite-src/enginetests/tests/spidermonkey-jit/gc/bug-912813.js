/*---
description: jit gc/bug-912813.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// |jit-test| slow
gczeal(9, 1)
for (var a = 0; a < 1; a++) {
    newGlobal({
        sameZoneAs: {}
    })
}

;__ce.end(undefined);
