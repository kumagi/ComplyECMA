/*---
description: jit auto-regress/bug743000.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-1da11a2bc5db-linux
// Flags:
//

try {
new Int32Array(new Proxy(new Uint8ClampedArray, {}))
throw new Error("Hey! you made .length work on proxies! Congrats!" +
                "Remove the try catch for karma points. :)");
} catch (e) { }

;__ce.end(undefined);
