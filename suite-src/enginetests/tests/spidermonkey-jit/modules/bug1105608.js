/*---
description: jit modules/bug1105608.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// export-from should throw SyntaxError until it's implemented.

var caught = false;
try {
  eval("export { a } from 'b';");
} catch (e) {
  caught = true;
}
assertEq(caught, true);

;__ce.end(undefined);
