/*---
description: jit gc/bug-924690.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
x = []
try {
    (function() {
        schedulegc(1);
        ((function() {
            return {
                y: function() {
                    u() = []
                }
            }
        })())
    })()
    watch.call(x, "valueOf", function() {})
    gc()
} catch (e) { print(e); }
try {
    (function() {
        x.valueOf =
        (function() {
                y();
        })
    })()
    x + 2
    print('foo')
} catch (e) { print(e); }

;__ce.end(undefined);
