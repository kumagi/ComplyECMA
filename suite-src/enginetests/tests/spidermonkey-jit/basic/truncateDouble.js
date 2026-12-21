/*---
description: jit basic/truncateDouble.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/

// check correctness of truncation of doubles slightly outside the int32_t range.

function truncate(x) {
  return x | 0;
}

assertEq(truncate(0xffffffff), -1);
assertEq(truncate(0xffffffff + 5000.5), 4999);
assertEq(truncate(-0xffffffff - 5000.5), -4999);

;__ce.end(undefined);
