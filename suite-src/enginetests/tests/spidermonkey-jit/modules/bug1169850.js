/*---
description: jit modules/bug1169850.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// export-default should throw SyntaxError until it's implemented.

var caught = false;
try {
  eval("export default 1;");
} catch (e) {
  caught = true;
}
assertEq(caught, true);

;__ce.end(undefined);
