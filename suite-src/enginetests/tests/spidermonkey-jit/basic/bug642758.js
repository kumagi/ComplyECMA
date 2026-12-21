/*---
description: jit basic/bug642758.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function Integer( value, exception ) { }
try {
new Integer( Math.LN2, ++INVALID_INTEGER_VALUE? exception+1.1: 1900 );
} catch (e) {}

;__ce.end(undefined);
