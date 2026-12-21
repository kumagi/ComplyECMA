/*---
description: jit basic/bug673705-2.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
function bug673705() {
  var x;
  try {
    try {
    } catch (e) {
    }
  } finally {
  }
  print(x);
  return x;
}
assertEq(bug673705(), undefined);

;__ce.end(undefined);
