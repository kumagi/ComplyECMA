/*---
description: jit auto-regress/bug779390.js
info: source=spidermonkey-jit-test license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, jit-prologue.js, sm-shell.js]
flags: [noStrict]
---*/
// Binary: cache/js-dbg-64-b46621aba6fd-linux
// Flags: --ion-eager
//

function TestCase(n, d, e, a) {
  this.passed = getTestCaseResult(e, a);
}
function getTestCaseResult(expected, actual) {}
try {
for (var i = 0; i < bomchars.length; i++)
  try {} catch(ex) {}
} catch(exc0) {}
["a"].map(function(s) {gczeal(4);})[0]
new TestCase();
new TestCase("", "", 5e-324, i);

;__ce.end(undefined);
