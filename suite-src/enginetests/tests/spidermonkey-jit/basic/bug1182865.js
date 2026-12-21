/*---
description: jit basic/bug1182865.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

for (var j = 0; j < 99; j++) {
    Array[{
        f() {
            eval()
        }
    }];
}

;__ce.end(undefined);
