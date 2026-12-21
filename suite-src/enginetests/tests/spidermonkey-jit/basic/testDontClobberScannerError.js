/*---
description: jit basic/testDontClobberScannerError.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
var caught = false;
try {
    Function("a, @", "");
} catch(e) {
    assertEq(e.toString().search("SyntaxError: malformed formal parameter") == -1, true);
    assertEq(e.toString().search("SyntaxError: illegal character")          == -1, false);
    caught = true;
}
assertEq(caught, true);

;__ce.end(undefined);
