/*---
description: jit basic/bug826581.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Don't crash.

try {
    x = "          ()    ";
    for (var y = 0; y < 19; y++) {
        x += x;
    }
} catch (e) {}

try {
	"".replace(x, "", "gy");
} catch (e) { }

;__ce.end(undefined);
